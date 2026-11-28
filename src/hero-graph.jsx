import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { createRoot } from 'react-dom/client';
import ForceGraph2D from 'react-force-graph-2d';
import { healthSymbols } from './health-symbols.js';

// Set by mountHeroGraph. The lite bundle leaves it empty, so it ships without Three.js and draws in 2D.
let ForceGraph3D = null;

const idleDelay = 2400;
const symbolDuration = 5400;
const pullbackDuration = 1000;
const featuredCueDuration = 1450;

function supportsWebGL() {
  try {
    const context = document.createElement('canvas').getContext('webgl2', { antialias: false });
    if (!context) return false;
    context.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

const topicsByBranch = {
  clinical: ['Rehabilitation', 'Clinical Education', 'Patient Care'],
  norsked: ['Therapist directory', 'Appointment requests', 'Practice calendar'],
  scheduling: ['Follow-ups', 'Travel distance'],
  qa: ['Acceptance Testing', 'Defect Triage', 'Release Checks'],
  agent: ['Costing', 'Apps Script', 'Small business'],
  opd: ['Treatment census'],
  grading: ['Paperless assessment'],
  feedback: ['Rotation feedback'],
  norti: ['Clinical question bank'],
};

const networkMenu = document.getElementById('graph-index');
const branches = [...networkMenu.querySelectorAll('[data-node]')].map((link) => ({
  id: link.dataset.node,
  label: link.textContent.trim(),
  target: link.hash,
  color: link.style.getPropertyValue('--branch-color').trim(),
  featured: link.dataset.node === 'norsked',
  topics: topicsByBranch[link.dataset.node],
}));

function createNetwork() {
  const nodes = [{ id: 'adrian', label: 'Adrian', target: '#about', x: 0, y: 0, z: 0, color: '#F8FAFC', core: true }];
  const links = [];

  branches.forEach(({ topics, ...branch }, index) => {
    const angle = index * 2 * Math.PI / branches.length - Math.PI / 2;
    const branchX = Math.cos(angle) * 100;
    const branchY = Math.sin(angle) * 100;
    const branchZ = (index % 2 ? -1 : 1) * (19 + index * 8);
    nodes.push({ ...branch, x: branchX, y: branchY, z: branchZ });
    links.push({ source: 'adrian', target: branch.id, distance: 103 });

    topics.forEach((label, topicIndex) => {
      const id = `${branch.id}-${topicIndex}`;
      const spread = angle + (topicIndex - (topics.length - 1) / 2) * .69;
      nodes.push({ id, label, color: branch.color,
        x: branchX + Math.cos(spread) * 54, y: branchY + Math.sin(spread) * 54,
        z: branchZ + (topicIndex - (topics.length - 1) / 2) * 38 });
      links.push({ source: branch.id, target: id, distance: 43 });
    });
  });

  for (const [source, target] of [['qa', 'agent'], ['qa', 'norsked'], ['scheduling', 'clinical'], ['scheduling', 'opd'], ['grading', 'feedback'], ['grading', 'norti']]) {
    links.push({ source, target, distance: 131, crosslink: true });
  }
  const symbols = healthSymbols.map((shape) => {
    const edges = shape.strokes.flatMap((stroke) => stroke.slice(1).map((end, index) => [stroke[index], end]));
    const pointCount = (shape.points ?? shape.pose(0)).length;
    const extras = nodes.length - pointCount;
    // Place the added nodes along existing strokes to preserve the silhouette.
    const subdivisions = new Map();
    for (let index = 0; index < extras; index++) {
      const edgeIndex = Math.floor(index * edges.length / extras);
      const occupants = subdivisions.get(edgeIndex) ?? [];
      occupants.push(pointCount + index);
      subdivisions.set(edgeIndex, occupants);
    }
    const additions = [];
    const symbol = { ...shape, additions };
    edges.forEach(([start, end], edgeIndex) => {
      const between = subdivisions.get(edgeIndex) ?? [];
      between.forEach((index, position) => {
        additions[index - pointCount] = [start, end, (position + 1) / (between.length + 1)];
      });
      const path = [start, ...between, end];
      for (let index = 1; index < path.length; index++) {
        links.push({ source: nodes[path[index - 1]].id, target: nodes[path[index]].id, symbol });
      }
    });
    return symbol;
  });
  for (const node of nodes) node.anchor = { x: node.x, y: node.y, z: node.z };
  return { nodes, links, symbols };
}

function linkStrength(link) {
  return link.symbol ? 0 : link.crosslink ? .08 : .35;
}

function nodeCharge(node) {
  return node.core ? -100 : node.target ? -46 : -22;
}

function setNetworkForces(graph, active) {
  graph.d3Force('link').strength(active ? linkStrength : 0);
  graph.d3Force('charge').strength(active ? nodeCharge : 0);
}

function clearVelocity(nodes) {
  for (const node of nodes) node.vx = node.vy = node.vz = 0;
}

function moveFromCenter(graph, use3D) {
  // Start on the same sightline as zoomToFit so the pullback doesn't pan or orbit.
  if (use3D) {
    const { position } = graph.camera();
    const target = graph.controls().target;
    const offset = position.clone().sub(target);
    return (fraction) => position.copy(target).addScaledVector(offset, fraction);
  }
  const fittedZoom = graph.zoom();
  return (fraction) => graph.zoom(fittedZoom / fraction);
}

function layoutForce(nodes, size, use3D, motion, graph, featuredAnchor) {
  const aspect = Math.max(.68, Math.min(2, size.width / size.height));
  const centerX = size.width / 2;
  const centerY = size.height / 2;
  const shortSide = Math.min(size.width, size.height);
  const reach = shortSide * .19;
  const influence = shortSide * .32;
  const narrow = size.width <= 680;
  // Aim the featured branch sideways on phones to keep it clear of the action row.
  const rotation = narrow && featuredAnchor ? -Math.atan2(featuredAnchor.y, featuredAnchor.x) : 0;
  const cosine = Math.cos(rotation);
  const sine = Math.sin(rotation);
  const symbolX = narrow ? 0 : size.width * .23;
  const symbolY = (size.symbolTop + size.symbolBottom) / 2 - centerY;
  const availableHeight = narrow ? (size.symbolBottom - size.symbolTop) * 1.08 : size.height * .52;
  const symbolSize = Math.min(size.width * (narrow ? .78 : .42), availableHeight, 440) / 2;

  return () => {
    if (motion.cameraIntro || (motion.fitted && !motion.enabled)) return;
    const depth = use3D ? graph.camera().position.distanceTo(graph.controls().target) : undefined;
    const origin = graph.screen2GraphCoords(centerX, centerY, depth);
    const right = graph.screen2GraphCoords(centerX + 1, centerY, depth);
    const down = graph.screen2GraphCoords(centerX, centerY + 1, depth);
    const symbol = motion.symbol;
    const outlinePoints = symbol?.pose?.(motion.phase) ?? symbol?.points;
    const points = outlinePoints && [...outlinePoints, ...symbol.additions.map(([start, end, progress]) => {
      const [x, y] = outlinePoints[start];
      const [nextX, nextY] = outlinePoints[end];
      return [x + (nextX - x) * progress, y + (nextY - y) * progress];
    })];
    const pointer = motion.pointer;
    const drift = motion.fitted ? symbol ? 3 : 11 : 0;

    // A camera-facing plane keeps the symbols legible as the 3D camera orbits.
    for (const [index, node] of nodes.entries()) {
      const phase = motion.phase + index * .86;
      const baseX = points ? origin.x : (node.anchor.x * cosine - node.anchor.y * sine) * aspect * 1.32;
      const baseY = points ? origin.y : (node.anchor.x * sine + node.anchor.y * cosine) * 1.23;
      const baseZ = points ? origin.z : node.anchor.z;
      let pixelX = Math.sin(phase) * drift;
      let pixelY = Math.cos(phase * .78) * drift;

      if (points) {
        pixelX += symbolX + points[index][0] * symbolSize;
        pixelY += symbolY + points[index][1] * symbolSize;
      } else if (pointer && motion.fitted) {
        // Each anchor pulls toward the pointer from its own position on screen.
        const anchor = graph.graph2ScreenCoords(baseX, baseY, baseZ);
        const dx = pointer.x - anchor.x;
        const dy = pointer.y - anchor.y;
        const gap = Math.hypot(dx, dy);
        const proximity = 1 / (1 + (gap / influence) ** 2);
        const pull = node.core ? .7 : node.target ? .84 : 1;
        const shift = Math.min(gap * .66, reach * (.22 + .78 * proximity)) * pull / Math.max(1, gap);
        pixelX += dx * shift;
        pixelY += dy * shift;
      }

      const x = baseX + pixelX * (right.x - origin.x) + pixelY * (down.x - origin.x);
      const y = baseY + pixelX * (right.y - origin.y) + pixelY * (down.y - origin.y);
      node.vx += (x - node.x) * .14;
      node.vy += (y - node.y) * .14;
      if (use3D) {
        const z = baseZ + pixelX * (right.z - origin.z) + pixelY * (down.z - origin.z);
        node.vz += (z - node.z) * .14;
      }
    }
  };
}

function endpointId(endpoint) {
  return typeof endpoint === 'object' ? endpoint.id : endpoint;
}

function nodeRadius(node, scale, symbol) {
  if (symbol) return (node.core ? 7 : node.target ? 5 : 3.8) / Math.max(scale, .7);
  if (node.core) return 23 / Math.max(scale, .7);
  return (node.featured ? 8 : node.target ? 5.7 : 2.9) / Math.max(scale, .85);
}

function circle(context, x, y, radius) {
  context.beginPath();
  context.arc(x, y, radius, 0, 2 * Math.PI);
}

function paintNode(node, context, scale, highlighted, symbol, captioned) {
  const { x, y } = node;
  const radius = nodeRadius(node, scale, symbol);
  const active = node.id === highlighted;
  context.save();

  circle(context, x, y, radius);
  context.fillStyle = node.color;
  context.globalAlpha = node.target ? 1 : .59;
  context.fill();

  if (active) {
    circle(context, x, y, radius + 3 / scale);
    context.strokeStyle = '#F8FAFC';
    context.lineWidth = 1.25 / scale;
    context.stroke();
  }

  if (!symbol && !captioned && (node.target || active)) {
    const fontSize = (node.core || active ? 14 : 13) / scale;
    context.globalAlpha = 1;
    context.font = `${node.target ? 650 : 500} ${fontSize}px Inter, system-ui, sans-serif`;
    context.textAlign = 'center';
    context.textBaseline = 'top';
    context.lineJoin = 'round';
    context.strokeStyle = '#0F172A';
    context.lineWidth = 3.5 / scale;
    const textY = y + radius + (active ? 7 : 4) / scale;
    context.strokeText(node.label, x, textY);
    context.fillStyle = '#F8FAFC';
    context.fillText(node.label, x, textY);
  }
  context.restore();
}

function paintPointerArea(node, color, context, scale, symbol) {
  const hitRadius = (node.target ? 14 : 9) / scale;
  circle(context, node.x, node.y, Math.max(nodeRadius(node, scale, symbol), hitRadius));
  context.fillStyle = color;
  context.fill();
}

function KnowledgeGraph({ stage, hero }) {
  const graph = useRef();
  const touch = useRef(null);
  const featuredCue = useRef(null);
  const selectionCue = useRef(null);
  const motion = useRef({
    pointer: null, held: null, enabled: false, fitted: false, fitTicks: 0,
    cameraIntro: null, featuredUntil: 0,
    lastInput: 0, lastFrame: 0, phase: 0, symbol: null, outline: null, changedAt: 0,
  });
  const [use3D] = useState(() => Boolean(ForceGraph3D) && supportsWebGL());
  const [data] = useState(createNetwork);
  const featuredNode = useMemo(() => data.nodes.find((node) => node.featured), [data]);
  const [size, setSize] = useState(null);
  const [outline, setOutline] = useState(null);
  const [highlighted, setHighlighted] = useState('');
  const [previewed, setPreviewed] = useState('');
  const [dragged, setDragged] = useState('');
  const activeId = dragged || previewed || highlighted;
  const activeNode = data.nodes.find((node) => node.id === activeId);
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const motionEnabled = !reduced;
  const openingDistance = use3D ? .32 : .44;
  const showLink = useMemo(() => (link) => (link.symbol || null) === outline, [outline]);

  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setReduced(preference.matches);
    preference.addEventListener('change', updatePreference);
    return () => preference.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    function syncMenu() {
      motion.current.browsing = networkMenu.dataset.open === 'true';
      motion.current.lastInput = performance.now();
      setPreviewed(networkMenu.dataset.preview || '');
    }
    const observer = new MutationObserver(syncMenu);
    observer.observe(networkMenu, { attributes: true, attributeFilter: ['data-open', 'data-preview'] });
    syncMenu();
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const copy = hero.querySelector('.hero-copy');
    const actions = hero.querySelector('.hero-actions');
    const observer = new ResizeObserver(() => {
      const bounds = stage.getBoundingClientRect();
      const width = Math.floor(bounds.width);
      const height = Math.floor(bounds.height);
      if (!width || !height) return;
      const narrow = width <= 680;
      const symbolTop = narrow ? copy.offsetTop + copy.offsetHeight + 12 : 0;
      const symbolBottom = narrow ? actions.offsetTop - 12 : height;
      setSize((previous) => {
        if (previous?.width === width && previous.height === height &&
            previous.symbolTop === symbolTop && previous.symbolBottom === symbolBottom) return previous;
        return { width, height, symbolTop, symbolBottom };
      });
    });
    observer.observe(stage);
    observer.observe(copy);
    observer.observe(actions);
    return () => observer.disconnect();
  }, [hero, stage]);

  const ready = Boolean(size);
  useEffect(() => {
    if (!ready) return;
    const instance = graph.current;
    instance.d3Force('link').distance((link) => link.distance || 0).strength(linkStrength);
    instance.d3Force('charge').strength(nodeCharge);
    // Our anchored layout controls the center so the default force cannot cancel pointer motion.
    instance.d3Force('center', null);
    if (use3D) {
      const controls = instance.controls();
      controls.enableZoom = false;
      controls.enablePan = false;
      controls.enableDamping = false;
      controls.autoRotateSpeed = .56;
      instance.renderer().setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    }
  }, [ready, use3D]);

  function updateOrbit() {
    if (use3D && graph.current) {
      const input = motion.current;
      graph.current.controls().autoRotate = input.enabled && input.fitted && input.held === null;
    }
  }

  function resetPointer() {
    motion.current.pointer = null;
  }

  function clearFeaturedCue() {
    motion.current.featuredUntil = 0;
    if (featuredCue.current) featuredCue.current.hidden = true;
  }

  function positionFeaturedCue(instance) {
    const cue = featuredCue.current;
    if (!cue || !featuredNode) return;
    const { x, y } = instance.graph2ScreenCoords(featuredNode.x, featuredNode.y, featuredNode.z);
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;
    cue.style.transform = `translate(${x}px, ${y}px)`;
    cue.hidden = false;
  }

  function positionSelection(instance) {
    const cue = selectionCue.current;
    if (!cue) return;
    const featured = activeNode === featuredNode && motion.current.featuredUntil;
    if (!activeNode || !motion.current.fitted || featured) {
      cue.hidden = true;
      return;
    }

    const { x, y } = instance.graph2ScreenCoords(activeNode.x, activeNode.y, activeNode.z);
    if (!(x >= 0 && x <= size.width && y >= 0 && y <= size.height)) {
      cue.hidden = true;
      return;
    }
    const { position, fov } = instance.camera();
    const distance = Math.hypot(position.x - activeNode.x, position.y - activeNode.y, position.z - activeNode.z);
    const depthScale = size.height / (2 * distance * Math.tan(fov * Math.PI / 360));
    const diameter = Math.min(56, Math.max(24, 15 * depthScale));
    const labelCenter = Math.min(size.width - 90, Math.max(90, x));
    cue.style.setProperty('--node-cue-size', `${diameter}px`);
    cue.style.setProperty('--node-label-offset', `${labelCenter - x}px`);
    cue.toggleAttribute('data-label-above', y > size.height * .72);
    cue.style.transform = `translate(${x}px, ${y}px)`;
    cue.hidden = false;
  }

  useEffect(() => {
    if (use3D && graph.current) positionSelection(graph.current);
  }, [activeNode, size, use3D]);

  function finishFit(instance, input) {
    input.cameraIntro = null;
    input.fitted = true;
    input.lastInput = input.lastFrame = performance.now();
    setNetworkForces(instance, input.enabled);
    if (!input.enabled) clearVelocity(data.nodes);
    updateOrbit();
  }

  useEffect(() => {
    if (!ready) return;
    const instance = graph.current;
    const input = motion.current;

    function updateVisibility() {
      input.enabled = motionEnabled && !hero.hidden;
      input.lastFrame = input.lastInput = performance.now();
      if (!input.enabled) clearFeaturedCue();
      if (hero.hidden) {
        if (input.cameraIntro) {
          input.cameraIntro.move(1);
          finishFit(instance, input);
        }
        input.held = null;
        touch.current = null;
        resetPointer();
        instance.pauseAnimation();
      } else {
        if (input.fitted) {
          setNetworkForces(instance, input.enabled && !input.symbol);
          if (!input.enabled) clearVelocity(data.nodes);
        }
        instance.resumeAnimation();
        instance.d3ReheatSimulation();
      }
      updateOrbit();
    }

    function releasePointer(event) {
      if (input.held !== event.pointerId) return;
      input.held = null;
      input.lastInput = input.lastFrame = performance.now();
      updateOrbit();
    }

    const observer = new MutationObserver(updateVisibility);
    observer.observe(hero, { attributes: true, attributeFilter: ['hidden'] });
    window.addEventListener('pointerup', releasePointer, true);
    window.addEventListener('pointercancel', releasePointer, true);
    if (!motionEnabled) resetPointer();
    updateVisibility();
    return () => {
      observer.disconnect();
      window.removeEventListener('pointerup', releasePointer, true);
      window.removeEventListener('pointercancel', releasePointer, true);
    };
  }, [ready, hero, use3D, motionEnabled, data.nodes]);

  useEffect(() => {
    if (!size) return;
    const instance = graph.current;
    const input = motion.current;
    clearFeaturedCue();
    if (input.cameraIntro) {
      input.cameraIntro.move(1);
      input.cameraIntro = null;
      hero.dispatchEvent(new Event('graph-intro-cancel'));
    }
    input.fitted = false;
    input.fitTicks = 0;
    input.lastInput = performance.now();
    input.symbol = input.outline = null;
    setOutline(null);
    setNetworkForces(instance, true);
    instance.d3Force('layout', layoutForce(data.nodes, size, use3D, input, instance, featuredNode?.anchor));
    instance.d3ReheatSimulation();
    updateOrbit();
  }, [size, data.nodes, use3D, featuredNode]);

  function advanceMotion() {
    const instance = graph.current;
    const input = motion.current;
    const now = performance.now();
    if (input.cameraIntro) {
      const intro = input.cameraIntro;
      const isPlaying = input.enabled && hero.dataset.homeIntro === 'pullback';
      const progress = isPlaying ? Math.min(1, (now - intro.startedAt) / pullbackDuration) : 1;
      const eased = progress * progress * (3 - 2 * progress);
      intro.move(openingDistance ** (1 - eased));
      if (progress === 1) {
        finishFit(instance, input);
        if (isPlaying) {
          input.featuredUntil = now + featuredCueDuration;
          positionFeaturedCue(instance);
          hero.dispatchEvent(new Event('graph-intro-finish'));
        }
      }
      return;
    }

    if (!input.fitted) {
      if (++input.fitTicks === 18) {
        instance.zoomToFit(0, Math.min(82, size.width * .12, size.height * .22));
        if (input.enabled && hero.dataset.homeIntro === 'waiting') {
          setNetworkForces(instance, false);
          clearVelocity(data.nodes);
          const move = moveFromCenter(instance, use3D);
          move(openingDistance);
          input.cameraIntro = { move, startedAt: now };
          hero.dispatchEvent(new CustomEvent('graph-intro-start', { detail: pullbackDuration }));
        } else {
          finishFit(instance, input);
        }
      }
      return;
    }

    if (use3D) positionSelection(instance);
    if (input.featuredUntil) {
      if (now >= input.featuredUntil) clearFeaturedCue();
      else positionFeaturedCue(instance);
    }
    if (!input.enabled || input.held !== null) return;
    input.phase += Math.min(36, now - input.lastFrame) * .0018;
    input.lastFrame = now;

    const idleFor = input.browsing ? -1 : now - input.lastInput - idleDelay;
    const next = idleFor < 0 ? null : data.symbols[Math.floor(idleFor / symbolDuration) % data.symbols.length];
    if (next !== input.symbol) {
      input.symbol = next;
      input.changedAt = now;
      setNetworkForces(instance, !next);
    }

    // Connect the new outline once the nodes are already on their way into place.
    if (input.outline !== input.symbol && now - input.changedAt >= 210) {
      input.outline = input.symbol;
      setOutline(input.outline);
    }
  }

  function selectedLink(link) {
    return activeId && (endpointId(link.source) === activeId || endpointId(link.target) === activeId);
  }

  function colorLink(link) {
    if (selectedLink(link)) return '#F8FAFC';
    if (link.symbol) return '#84c4c7';
    return link.crosslink ? '#43576d' : '#758fa9';
  }

  function holdPointer(event) {
    if (!event.isPrimary || event.target.closest('a')) return;
    motion.current.held = event.pointerId;
    updateOrbit();
    if (use3D && event.pointerType === 'touch') {
      touch.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    }
  }

  function movePointer(event) {
    if (touch.current && movedTouch(event)) touch.current = null;
    const input = motion.current;
    if (!motionEnabled || event.pointerType === 'touch' || input.held !== null) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    input.pointer = {
      x: Math.max(0, Math.min(bounds.width, event.clientX - bounds.left)),
      y: Math.max(0, Math.min(bounds.height, event.clientY - bounds.top)),
    };
    input.lastInput = performance.now();
  }

  function movedTouch(event) {
    const start = touch.current;
    return !start || start.id !== event.pointerId || Math.hypot(event.clientX - start.x, event.clientY - start.y) > 10;
  }

  function openNode(node) {
    if (node?.target) hero.dispatchEvent(new CustomEvent('graph-navigate', { detail: node.target }));
  }

  function completeTouch(event) {
    const tapped = !movedTouch(event);
    touch.current = null;
    if (!tapped || !graph.current) return;

    // A quick touch can end before the graph's next hover frame.
    const bounds = event.currentTarget.getBoundingClientRect();
    let nearest;
    let distance = 20;
    for (const node of data.nodes) {
      if (!node.target) continue;
      const point = graph.current.graph2ScreenCoords(node.x, node.y, node.z);
      const gap = Math.hypot(bounds.left + point.x - event.clientX, bounds.top + point.y - event.clientY);
      if (gap < distance) {
        nearest = node;
        distance = gap;
      }
    }
    // Let the tap's native focus settle before focusing the destination heading.
    if (nearest) requestAnimationFrame(() => openNode(nearest));
  }

  const Graph = use3D ? ForceGraph3D : ForceGraph2D;
  const rendering = use3D ? {
    controlType: 'orbit',
    showNavInfo: false,
    nodeVal: (node) => outline ? node.target ? 1 : .65 : node.core ? 4 : node.featured ? 3.1 : node.target ? 1.9 : .7,
    nodeRelSize: 4.5,
    nodeOpacity: 1,
    nodeResolution: 12,
    linkOpacity: outline ? .86 : .6,
    linkWidth: (link) => selectedLink(link) ? 1.35 : outline ? .72 : 0,
  } : {
    nodeCanvasObject: (node, context, scale) => paintNode(node, context, scale, activeId, outline,
      node === featuredNode && Boolean(motion.current.featuredUntil)),
    nodePointerAreaPaint: (node, color, context, scale) => paintPointerArea(node, color, context, scale, outline),
    linkWidth: (link) => link.symbol ? 1.8 : link.crosslink ? .65 : 1,
    enableZoomInteraction: false,
  };

  return ready && createPortal(
    <div
      className="graph-canvas"
      data-graph-mode={use3D ? '3d' : '2d'}
      data-graph-pattern={outline?.id || 'network'}
      data-dragging={dragged || undefined}
      aria-hidden="true"
      onPointerDownCapture={holdPointer}
      onPointerMove={movePointer}
      onPointerLeave={resetPointer}
      onPointerCancel={() => { touch.current = null; }}
      onPointerUp={completeTouch}
    >
      <Graph
        {...rendering}
        ref={graph}
        graphData={data}
        width={size.width}
        height={size.height}
        backgroundColor="rgba(0,0,0,0)"
        warmupTicks={12}
        cooldownTicks={motionEnabled ? Infinity : 25}
        cooldownTime={Infinity}
        d3AlphaDecay={0}
        linkVisibility={showLink}
        linkColor={colorLink}
        nodeLabel={use3D ? () => '' : 'label'}
        onNodeHover={(node) => setHighlighted(node?.id || '')}
        onNodeClick={(node, event) => {
          if (!use3D || event?.pointerType !== 'touch') openNode(node);
        }}
        onNodeDrag={(node) => setDragged(node.id)}
        onNodeDragEnd={() => setDragged('')}
        onEngineTick={advanceMotion}
        enableNodeDrag
      />
      {use3D && (
        <span className="graph-selection" ref={selectionCue} hidden>
          <span>{activeNode?.label}</span>
        </span>
      )}
      {featuredNode && (
        <span className="graph-spotlight" ref={featuredCue} style={{ '--spotlight-time': `${featuredCueDuration}ms` }} hidden>
          <a href={featuredNode.target} tabIndex={-1}>{featuredNode.label}</a>
        </span>
      )}
    </div>,
    stage,
  );
}

export function mountHeroGraph(graph3D = null) {
  ForceGraph3D = graph3D;
  const mount = document.getElementById('hero-motion-root');
  const stage = document.getElementById('graph-stage');
  const hero = mount?.closest('.hero');
  if (!mount || !stage || !hero) return;
  const observer = new MutationObserver(mountWhenVisible);
  observer.observe(hero, { attributes: true, attributeFilter: ['hidden'] });
  mountWhenVisible();

  function mountWhenVisible() {
    if (hero.hidden) return;
    observer.disconnect();
    createRoot(mount).render(<KnowledgeGraph stage={stage} hero={hero} />);
  }
}
