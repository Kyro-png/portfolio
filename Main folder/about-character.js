(() => {
  const roam = document.querySelector('#about-character');
  const view = roam.closest('[data-portfolio-view]');
  const profile = view.querySelector('.about-profile');
  const title = view.querySelector('#about-title');
  const expertise = view.querySelector('.expertise');
  const nextLink = view.querySelector('.about-next');
  const actor = roam.querySelector('.cartoon-hit');
  const sprite = roam.querySelector('.cartoon-sprite');
  const blend = roam.querySelector('.cartoon-blend');
  const equipment = roam.querySelector('.cartoon-equipment');
  const hitShape = roam.querySelector('#cartoon-shape path');
  const header = document.querySelector('.site-header');
  const edgeCorners = [];
  const writtenStyles = new WeakMap();
  const lastOf = (list) => list[list.length - 1];
  // Page geometry cached on layout changes, so per-frame checks never force layout.
  let roamTop = 0;
  let roamLeft = 0;
  let headerHeight = 0;
  let headerSticky = true;
  const outlines = new Map();
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const mobileLayout = matchMedia('(max-width: 880px)');
  const stillSheet = { file: 'about-character-sprites.webp', columns: 3 };
  const sheets = {
    walk: { file: 'about-character-walk.webp', columns: 4 },
    side: { file: 'about-character-run-side.webp', columns: 4 },
    rear: { file: 'about-character-run-rear.webp', columns: 4 },
    overhead: { file: 'about-character-run-overhead.webp', columns: 4 },
    hop: { file: 'about-character-hop.webp', columns: 2 },
    routine: { file: 'about-character-routine.webp', columns: 3 },
    climb: { file: 'about-character-climb.webp', columns: 3 },
    downhill: { file: 'about-character-run-downhill.webp', columns: 4 },
    greet: { file: 'about-character-greet.webp', columns: 3 },
    skater: { file: 'about-character-skater.webp', columns: 2 },
    tasks: { file: 'about-character-tasks.webp', columns: 4 },
    gestures: { file: 'about-character-gestures.webp', columns: 4 },
    reactions: { file: 'about-character-reactions.webp', columns: 4 },
    sleepy: { file: 'about-character-sleepy.webp', columns: 3 },
    turn: { file: 'about-character-turn.webp', columns: 3 },
  };
  const poseInterval = 1000 / 12;
  const stride = Array(8).fill(poseInterval);
  const shortStride = stride.slice(0, 4);
  const poseFrame = (sheet, first) => ({ sheet, first, times: [1000], still: 4 });
  const animations = {
    walking: { sheet: sheets.walk, first: 0, times: stride, still: 4 },
    runningSide: { sheet: sheets.side, first: 0, times: stride, still: 4 },
    runningRear: { sheet: sheets.rear, first: 0, times: stride, still: 4 },
    runningOverhead: { sheet: sheets.overhead, first: 0, times: stride, still: 4 },
    runningDown: { sheet: sheets.downhill, first: 0, times: shortStride, still: 4 },
    runningDiagonal: { sheet: sheets.downhill, first: 4, times: shortStride, still: 4 },
    hopCrouch: { sheet: sheets.hop, first: 0, times: [100], still: 4 },
    hopAir: { sheet: sheets.hop, first: 1, times: [350], still: 4 },
    hopLand: { sheet: sheets.hop, first: 2, times: [120], still: 4 },
    hopBalance: { sheet: sheets.hop, first: 3, times: [300], still: 4 },
    lookTurn: { sheet: sheets.routine, first: 0, times: [115], still: 4 },
    lookGaze: { sheet: sheets.routine, first: 1, times: [250], still: 4 },
    squatLoad: { sheet: sheets.routine, first: 3, times: [140], still: 4 },
    squatSpring: { sheet: sheets.routine, first: 4, times: [320], still: 4 },
    squatLand: { sheet: sheets.routine, first: 5, times: [145], still: 4 },
    climbReach: poseFrame(sheets.climb, 0),
    climbHang: poseFrame(sheets.climb, 1),
    climbPull: poseFrame(sheets.climb, 2),
    climbPress: poseFrame(sheets.climb, 3),
    climbKnee: poseFrame(sheets.climb, 4),
    climbFinish: poseFrame(sheets.climb, 5),
    frontStand: poseFrame(sheets.greet, 3),
    frontWave: { sheet: sheets.greet, first: 3, times: [80, 140, 160, 120, 120], still: 4, sequence: [0, 1, 2, 1, 0] },
    boundLoad: poseFrame(sheets.skater, 0),
    boundAir: poseFrame(sheets.skater, 1),
    boundLand: poseFrame(sheets.skater, 2),
    boundBalance: poseFrame(sheets.skater, 3),
    coding: { sheet: sheets.tasks, first: 0, times: [200, 115, 115, 180], still: 0 },
    watering: { sheet: sheets.tasks, first: 4, times: [160, 235, 295, 230], still: 3 },
    chatting: { sheet: sheets.gestures, first: 0, times: [255, 150, 220, 235], still: 2 },
    thinking: { sheet: sheets.gestures, first: 4, times: [430, 270, 90, 265], still: 1 },
    idle: { sheet: sheets.reactions, first: 3, times: [1000], still: 1 },
    waving: { sheet: sheets.reactions, first: 0, times: [120, 150, 210, 135, 100], still: 1, sequence: [0, 1, 2, 1, 3] },
    peeking: { sheet: sheets.reactions, first: 4, times: [180, 270, 95, 350], still: 1 },
    seated: { sheet: stillSheet, first: 5, times: [1000], still: 5 },
    yawn: { sheet: sheets.sleepy, first: 2, times: [145, 585], still: 4 },
    stretch: { sheet: sheets.sleepy, first: 4, times: [220, 660, 150], sequence: [0, 1, 0], still: 4 },
    eyesLead: poseFrame(sheets.turn, 0),
    headFollows: poseFrame(sheets.turn, 1),
    shouldersFollow: poseFrame(sheets.turn, 2),
    shouldersDrop: poseFrame(sheets.turn, 3),
    handRises: poseFrame(sheets.turn, 4),
    yawnRelease: poseFrame(sheets.turn, 5),
  };
  const sleepyRoutine = [
    ['shouldersDrop', 300], ['handRises', 245], ['yawn', 730], ['yawnRelease', 310],
    ['shouldersDrop', 215], ['stretch', 1030], ['seated', 980],
  ];
  const idleDelay = 20000;
  const brakeDuration = 280;
  const resumeDuration = 300;
  const readySheets = new Set([stillSheet]);
  const paintedFrames = new WeakMap();
  let loadingSheets = false;
  const unavailableSheets = new Set();
  let inView = false;
  let headingVisible = false;
  let hovered = false;
  let frame = 0;
  let previousTime = 0;
  let currentOutline;
  let pointer = null;
  let visitorNear = false;
  let hoverOrigin;
  let releasedAt;
  let simulationTime = 0;
  let idleTime = 0;
  let sleepy = null;
  let nextPeekAt = 9000 + Math.random() * 4500;
  let nextNameHopAt = 1900;
  let nextGreetingAt = 8200;
  let greetingSide = -1;
  let playPass = 0;
  let lookingAtStop = false;
  let lastPeek;
  let gesture = null;
  let peek = null;
  let nameHop = null;
  const feetOffset = .43; // The sprite and scaling origin are both anchored at 93% of the cell.
  const routineLength = ['letters', 'box', 'hurdle', 'markers'];
  // WCAG 2.2.2: motion shouldn't run on indefinitely. After one pass through the routine (or a minute of
  // play if a scene can't fit the layout) the character yawns, sits, and stops. Clicking it plays another pass.
  const lapsBeforeRest = 1;
  const playTime = 60000;
  const actorLabel = actor.getAttribute('aria-label');
  let laps = 0;
  let settleAt = playTime;
  let resting = false;

  function preloadSheets() {
    if (loadingSheets || preference.matches) return;
    loadingSheets = true;
    for (const sheet of Object.values(sheets)) {
      // Keep a reference so the decoded sheet stays in memory for later frames.
      const image = sheet.image ?? new Image();
      sheet.image = image;
      image.src = './Pictures/' + sheet.file;
      image.decode().then(() => {
        readySheets.add(sheet);
        if (!view.hidden && position) draw();
      }).catch(() => {
        unavailableSheets.add(sheet);
        // Keep the original matching pose if an animation sheet is unavailable.
      });
    }
  }

  function updateOutline(sheet, index, mirrored) {
    const key = sheet.file + ':' + index + ':' + mirrored;
    if (key === currentOutline) return;
    if (!outlines.has(key)) {
      const name = sheetName(sheet);
      const encoded = typeof aboutCharacterContours !== 'undefined' && aboutCharacterContours[name]?.[index];
      const mask = encoded ? atob(encoded) : '';
      const [xOffset, yOffset] = registrationFor(sheet, index);
      const dx = mirrored ? -xOffset : xOffset;
      const size = 48;
      const paths = [];
      for (let y = 0; y < size && mask; y++) {
        let start = -1;
        for (let x = 0; x <= size; x++) {
          const bit = y * size + (mirrored ? size - 1 - x : x);
          const opaque = x < size && (mask.charCodeAt(bit >> 3) & (1 << (bit & 7)));
          if (opaque && start < 0) start = x;
          if (!opaque && start >= 0) {
            paths.push(`M${start / size + dx},${y / size + yOffset}H${x / size + dx}V${(y + 1) / size + yOffset}H${start / size + dx}Z`);
            start = -1;
          }
        }
      }
      // Without contour data, fall back to the whole cell so the character stays clickable.
      outlines.set(key, paths.join('') || 'M0,0H1V1H0Z');
    }
    hitShape.setAttribute('d', outlines.get(key));
    currentOutline = key;
  }

  // Skip inline-style writes whose value hasn't changed, so resting frames don't invalidate style.
  function setStyle(element, name, value) {
    const text = String(value);
    let written = writtenStyles.get(element);
    if (!written) writtenStyles.set(element, written = new Map());
    if (written.get(name) === text) return;
    written.set(name, text);
    element.style.setProperty(name, text);
  }

  function setHidden(element, hidden) {
    if (element.hidden !== hidden) element.hidden = hidden;
  }

  function sheetName(sheet) {
    return sheet.file.slice('about-character-'.length, sheet.file.lastIndexOf('.'));
  }

  function registrationFor(sheet, index) {
    return typeof aboutCharacterRunRegistration !== 'undefined' && aboutCharacterRunRegistration[sheetName(sheet)]?.[index] || [0, 0];
  }

  function showFrame(name, time, direction, layer = sprite) {
    const { sheet, first, times, still, sequence } = animations[name];
    const animated = readySheets.has(sheet) && !preference.matches;
    const source = animated ? sheet : stillSheet;
    let frameIndex = animated ? first : still;
    if (animated) {
      let offset = time % times.reduce((total, duration) => total + duration, 0);
      for (const duration of times) {
        if (offset < duration) break;
        offset -= duration;
        frameIndex++;
      }
      if (sequence) frameIndex = first + sequence[frameIndex - first];
    }
    if (layer === sprite) updateOutline(source, frameIndex, direction < 0);
    const cached = paintedFrames.get(layer);
    if (source === cached?.source && frameIndex === cached.index) return cached;

    setStyle(layer, '--sprite-sheet', 'url("./Pictures/' + source.file + '")');
    setStyle(layer, '--sprite-width', (source.columns * 100) + '%');
    const x = (frameIndex % source.columns) / (source.columns - 1) * 100;
    const y = Math.floor(frameIndex / source.columns) * 100;
    const [xOffset, yOffset] = registrationFor(source, frameIndex);
    setStyle(layer, '--sprite-position', x + '% ' + y + '%');
    setStyle(layer, '--frame-x', xOffset * 100 + '%');
    setStyle(layer, '--frame-y', yOffset * 100 + '%');
    const painted = { source, index: frameIndex, yOffset };
    paintedFrames.set(layer, painted);
    return painted;
  }

  const recentStops = [];
  const activities = ['coding', 'thinking', 'watering', 'chatting'];
  let field;
  let position;
  let trip = null;
  let restTime = 0;
  let restDuration = 1400;
  let activityIndex = 0;
  let facing = 1;
  let depthScale = 1;

  function distance(a, b) {
    return Math.hypot(b.x - a.x, b.y - a.y);
  }

  function between(a, b, amount) {
    return { x: a.x + (b.x - a.x) * amount, y: a.y + (b.y - a.y) * amount };
  }

  function ease(t) {
    return t * t * (3 - 2 * t);
  }

  function randomBetween(min, max) {
    return min + Math.random() * (max - min);
  }

  function contains(rect, point) {
    return point.x >= rect.left && point.x <= rect.right && point.y >= rect.top && point.y <= rect.bottom;
  }

  function pointClear(point) {
    return contains(field.bounds, point) && !field.obstacles.some((rect) => contains(rect, point));
  }

  function hitsRectangle(a, b, rect) {
    let enter = 0;
    let leave = 1;

    for (const [axis, min, max] of [['x', rect.left, rect.right], ['y', rect.top, rect.bottom]]) {
      const change = b[axis] - a[axis];
      if (change === 0) {
        if (a[axis] < min || a[axis] > max) return false;
        continue;
      }

      const first = (min - a[axis]) / change;
      const last = (max - a[axis]) / change;
      enter = Math.max(enter, Math.min(first, last));
      leave = Math.min(leave, Math.max(first, last));
      if (enter > leave) return false;
    }
    return true;
  }

  function pathClear(points) {
    // Each rendered segment is checked against the content boxes expanded by the largest sprite radius.
    return points.every((point, index) => (
      pointClear(point) && (!index || !field.obstacles.some((rect) => hitsRectangle(points[index - 1], point, rect)))
    ));
  }

  function routeAroundContent(start, end) {
    if (pathClear([start, end])) return [start, end];
    const corners = field.obstacles.flatMap(({ left, right, top, bottom }) => [
      { x: left - 3, y: top - 3 },
      { x: right + 3, y: top - 3 },
      { x: left - 3, y: bottom + 3 },
      { x: right + 3, y: bottom + 3 },
    ]).filter(pointClear);
    const points = [start, end, ...corners];
    const pending = new Set(points.map((_, index) => index));
    const cost = points.map(() => Infinity);
    const previous = points.map(() => -1);
    cost[0] = 0;

    // The visible corners form a small graph with an edge only where the whole segment is clear.
    while (pending.size) {
      let current = -1;
      for (const index of pending) {
        if (current === -1 || cost[index] < cost[current]) current = index;
      }
      if (!Number.isFinite(cost[current])) return null;
      if (current === 1) {
        const route = [];
        for (let index = current; index !== -1; index = previous[index]) route.unshift(points[index]);
        return route;
      }
      pending.delete(current);

      for (const next of pending) {
        const nextCost = cost[current] + distance(points[current], points[next]);
        if (nextCost < cost[next] && pathClear([points[current], points[next]])) {
          cost[next] = nextCost;
          previous[next] = current;
        }
      }
    }
    return null;
  }

  function curve(a, control, b) {
    return Array.from({ length: 16 }, (_, index) => {
      const t = (index + 1) / 16;
      return between(between(a, control, t), between(control, b, t), t);
    });
  }

  function roundRoute(route) {
    if (route.length === 2) {
      const [a, b] = route;
      const length = distance(a, b);
      const middle = between(a, b, .5);
      const bend = Math.min(field.size * .42, length * .22) * (Math.random() < .5 ? -1 : 1);
      for (const offset of [bend, -bend, bend * .35, -bend * .35, 2, -2]) {
        const control = {
          x: middle.x - (b.y - a.y) / length * offset,
          y: middle.y + (b.x - a.x) / length * offset,
        };
        const curved = [a, ...curve(a, control, b)];
        if (pathClear(curved)) return curved;
      }
      return route;
    }

    const rounded = [route[0]];
    for (let index = 1; index < route.length - 1; index++) {
      const corner = route[index];
      const before = route[index - 1];
      const after = route[index + 1];
      const trim = Math.min(40, distance(corner, before) * .29, distance(corner, after) * .29);
      for (const radius of [trim, trim / 2, trim / 4, 0]) {
        if (!radius) {
          rounded.push(corner);
          break;
        }
        const a = between(corner, before, radius / distance(corner, before));
        const b = between(corner, after, radius / distance(corner, after));
        const arc = [a, ...curve(a, corner, b)];
        if (pathClear([lastOf(rounded), ...arc, after])) {
          rounded.push(...arc);
          break;
        }
      }
    }
    rounded.push(lastOf(route));
    return pathClear(rounded) ? rounded : route;
  }

  function findPeekSpots(cardBoxes, cards, heading, ink, clearance) {
    const { bounds, size, obstacles, mobile } = field;
    const spots = [];

    function add(spot, protectedArea) {
      const points = [spot.entry, spot.hide, spot.lean, spot.exit];
      if (!pointClear(spot.entry) || !pointClear(spot.exit) || !points.every((point) => contains(bounds, point))) return;
      if (points.slice(1).some((point, index) => hitsRectangle(points[index], point, protectedArea))) return;
      spots.push(spot);
    }

    const rightCards = cardBoxes.filter((card) => card.right >= cards.right - 2);
    if (rightCards.length) {
      for (const [corner, card] of [['top', rightCards[0]], ['bottom', lastOf(rightCards)]]) {
        const depth = Math.min((card.bottom - card.top) * .38, size * .52);
        const y = corner === 'top' ? card.top + depth : card.bottom - depth;
        const entry = {
          x: card.right - size * .43,
          y: corner === 'top' ? cards.top - clearance - 4 : cards.bottom + clearance + 4,
        };
        const hide = { x: entry.x, y };
        if (distance(entry, hide) > size * 2.6) continue;
        add({
          id: 'card-' + corner, entry, hide,
          lean: { x: card.right - size * .064, y },
          exit: { x: cards.right + clearance + 3, y },
        }, obstacles[0]);
      }
    }

    if (!mobile) {
      const y = Math.max(bounds.top + 1, (heading.top + heading.bottom) / 2);
      const textInReach = ink.filter((line) => line.bottom >= y - clearance && line.top <= y + clearance);
      const cut = Math.ceil(Math.max(heading.right, ...textInReach.map((line) => line.right))) + 7;
      const entry = { x: Math.max(obstacles[0].right + 4, cut + clearance), y };
      add({
        id: 'heading', cut, entry,
        hide: { x: cut - size * .43, y },
        lean: { x: cut - size * .074, y },
        exit: { x: Math.min(bounds.right, entry.x + size * .23), y },
      }, obstacles[1]);
    }

    const pageRight = bounds.right + clearance;
    const edgeRows = mobile ? [field.floorBottom - 2] : [cards.top - clearance - 4, field.floorBottom - 2];
    for (const y of edgeRows) {
      const entry = { x: bounds.right - size * .1, y };
      const exit = { x: entry.x - size * .46, y };
      if (!pathClear([exit, entry, { x: bounds.right, y }])) continue;
      spots.push({
        id: 'page-edge', entry, exit,
        hide: { x: pageRight + size * .52, y },
        lean: { x: pageRight - size * .16, y },
      });
      break;
    }
    return spots;
  }

  function findCardGames(cardBoxes, cards, clearance) {
    const { size, mobile } = field;
    const games = [];
    const rows = mobile ? [cards.bottom + clearance + 3] : [cards.bottom + clearance + 3, cards.top - clearance - 3];
    for (const card of cardBoxes) {
      const inset = Math.min(size * .44, (card.right - card.left) * .22);
      const left = card.left + inset;
      const right = card.right - inset;
      // A smaller, crouching figure fits fully behind the shortest collapsed card.
      const scale = Math.min(.78, (card.bottom - card.top - 10) / size);
      if (scale < .28) continue;
      const tuckedY = card.bottom - size * feetOffset - 5;
      for (const [near, far] of [[left, right], [right, left]]) {
        for (const start of rows) {
          const entry = { x: near, y: start };
          if (!pointClear(entry)) continue;
          for (const finish of rows) {
            const exit = { x: far, y: finish };
            if (!pointClear(exit)) continue;
            const leanY = finish < card.top
              ? card.top + size * (.54 * scale - feetOffset)
              : Math.min(finish, card.bottom + size * .43);
            games.push({
              id: 'card-game', game: true, scale, entry, exit,
              hide: { x: near, y: tuckedY }, cross: { x: far, y: tuckedY }, lean: { x: far, y: leanY },
            });
          }
        }
      }
    }
    return games;
  }

  function measureHeading(area) {
    const style = getComputedStyle(title);
    const fontSize = parseFloat(style.fontSize);
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = Math.ceil(fontSize * 2);
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return { glyphs: [], perches: {} };
    ctx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const range = document.createRange();
    const glyphs = [];
    const perches = {};
    const name = title.firstChild;
    const surname = name?.nodeType === Node.TEXT_NODE ? name.data.lastIndexOf('Calderon') : -1;
    const text = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
    while (text.nextNode()) {
      const node = text.currentNode;
      for (let index = 0; index < node.length; index++) {
        const letter = node.data[index];
        if (!letter.trim()) continue;
        range.setStart(node, index);
        range.setEnd(node, index + 1);
        const box = range.getBoundingClientRect();
        const m = ctx.measureText(letter);
        const ascent = m.fontBoundingBoxAscent ?? box.height * .8;
        const baseline = box.top - area.top + ascent;
        const x = box.left - area.left;
        const glyph = {
          baseline,
          left: x - m.actualBoundingBoxLeft,
          right: x + m.actualBoundingBoxRight,
          top: baseline - m.actualBoundingBoxAscent,
          bottom: baseline + m.actualBoundingBoxDescent,
        };
        glyphs.push(glyph);

        if (node !== name || surname < 0) continue;
        const perch = index === surname + 2 || index === surname + 3 ? letter :
          index === 0 && letter === 'A' ? 'firstA' : index === 1 && letter === 'd' ? 'firstD' : null;
        if (!perch) continue;
        // The left and right bearings of a “d” include the bowl. Sample only its ascender.
        const origin = Math.ceil(fontSize / 2);
        const probeBaseline = Math.ceil(fontSize);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillText(letter, origin, probeBaseline);
        const firstRow = Math.max(0, Math.floor(probeBaseline - m.actualBoundingBoxAscent));
        const { data } = ctx.getImageData(0, firstRow, canvas.width, 4);
        let left = canvas.width;
        let right = -1;
        for (let pixel = 0; pixel < data.length / 4; pixel++) {
          if (data[pixel * 4 + 3] < 120) continue;
          const column = pixel % canvas.width;
          left = Math.min(left, column);
          right = Math.max(right, column);
        }
        perches[perch] = {
          x: right < left ? (glyph.left + glyph.right) / 2 : x + (left + right + 1) / 2 - origin,
          y: glyph.top,
          baseline,
        };
      }
    }
    return { glyphs, perches };
  }

  function hopPosition(from, to, lift, t) {
    const feet = between(from, to, ease(t));
    return { feet, height: lift * Math.max(0, 4 * t * (1 - t)) ** .78 };
  }

  function findNameHop({ glyphs, perches }, ink, area) {
    const { bounds, obstacles, size, mobile } = field;
    if (!glyphs.length) return null;
    const protectedInk = [...glyphs, ...ink];
    const rows = [...new Set(glyphs.map((glyph) => glyph.baseline))];
    const id = 'name-hop';

    function clearsInk(legs, scale) {
      const width = size * scale * .48;
      const height = size * scale * .95;
      return legs.every(({ from, to, lift }) => Array.from({ length: 41 }, (_, index) => index / 40).every((t) => {
        const step = hopPosition(from, to, lift, t);
        const { x } = step.feet;
        const bottom = step.feet.y - step.height;
        const top = bottom - height;
        const left = x - width;
        const right = x + width;
        return top >= 4 && left >= 2 && right <= area.width - 2 &&
          protectedInk.every((box) => box.right <= left || box.left >= right || box.bottom <= top || box.top >= bottom - .25);
      }));
    }

    const { d, l, firstD, firstA } = perches;
    for (const [start, finish] of [[d, l], [firstD, firstA]]) {
      if (!start || !finish) continue;
      if (start === firstD && (!mobile || start.baseline === d?.baseline)) continue;
      const edge = Math.max(...glyphs.filter((glyph) => glyph.baseline === start.baseline).map((glyph) => glyph.right));
      const scale = mobile ? Math.min(start === firstD ? .32 : .46, (area.width - edge - 12) / size) : Math.min(.36, 42 / size);
      const liftScale = start === firstD ? .53 : 1;
      const takeoff = { x: edge + size * scale * .55 + 7, y: start.y + size * .12 };
      const entry = {
        x: Math.max(obstacles[0].right + 7, takeoff.x + size * .25),
        y: Math.max(bounds.top + 2, takeoff.y - size * feetOffset),
      };
      const legs = [
        { from: takeoff, to: start, lift: size * .26 * liftScale },
        { from: start, to: finish, lift: size * .14 * liftScale },
        { from: finish, to: takeoff, lift: size * .29 * liftScale },
      ];
      const handReach = size * scale * .45;
      const torsoReach = size * scale * .72;
      const gripClear = ink.every((box) => (
        box.right <= Math.min(start.x, takeoff.x) - handReach || box.left >= Math.max(start.x, takeoff.x) + handReach ||
        box.bottom <= start.y - torsoReach || box.top >= start.y + size * scale
      ));
      if (scale >= .22 && (mobile || pointClear(entry)) && clearsInk(legs, scale)) {
        return { id, entry, takeoff, scale, legs, beside: mobile, grip: gripClear ? start : null };
      }
    }

    // A narrow layout can use either open end of a line without changing the heading.
    for (const baseline of d ? [d.baseline, ...rows.filter((row) => row !== d.baseline)] : rows) {
      const row = glyphs.filter((glyph) => glyph.baseline === baseline);
      const left = Math.min(...row.map((glyph) => glyph.left));
      const right = Math.max(...row.map((glyph) => glyph.right));
      for (const [min, max, direction] of [[right + 3, area.width - 3, 1], [3, left - 3, -1]]) {
        const scale = Math.min(.53, (max - min) / size);
        if (scale < .24) continue;
        const half = size * scale / 2;
        const travel = Math.min(14, Math.max(0, max - min - half * 2));
        const near = direction > 0 ? min + half : max - half;
        for (const x of [near, (min + max - travel * direction) / 2]) {
          const takeoff = { x, y: baseline - size * .07 };
          const perch = { x: x + travel * direction, y: takeoff.y };
          const point = { x: perch.x, y: perch.y + size * .16 };
          const legs = [
            { from: takeoff, to: perch, lift: size * .18 },
            { from: perch, to: point, lift: size * .10 },
          ];
          if (clearsInk(legs, scale)) return { id, beside: true, takeoff, scale, legs };
        }
      }
    }
    return null;
  }

  function findPlaySpace(area, cards, heading) {
    const { bounds, obstacles, size, mobile } = field;
    const side = size * .78;
    const x = mobile ? area.width / 2 : (obstacles[0].right + bounds.right) / 2;
    const centerY = mobile
      ? field.ground - size * (.24 + feetOffset)
      : Math.max(bounds.top + size * .64, heading.top + size * .72);
    const y = centerY + size * feetOffset;
    const left = { x: x - side, y };
    const right = { x: x + side, y };
    const entry = { x: left.x, y: centerY };
    const far = { x: right.x, y: centerY };
    const lift = size * .46;
    const scale = mobile ? .72 : 1;
    if (!pathClear([entry, far])) return null;
    if (mobile) {
      if (y - lift - size * scale < cards.bottom + 4) return null;
    } else if (!pathClear([entry, { x: entry.x, y: centerY - lift }, { x: far.x, y: centerY - lift }, far])) {
      return null;
    }
    return { x, y, entry, left, right, scale };
  }

  function cacheGeometry(area = roam.getBoundingClientRect()) {
    roamTop = area.top + scrollY;
    roamLeft = area.left + scrollX;
    headerHeight = header.offsetHeight;
    headerSticky = ['sticky', 'fixed'].includes(getComputedStyle(header).position);
  }

  function sceneIsVisible(point) {
    // Uses cached page offsets: this runs every frame, right after the previous frame's style writes.
    const y = roamTop - scrollY + point.y;
    const top = headerSticky ? headerHeight : Math.max(0, headerHeight - scrollY);
    return y >= top + field.size * .25 && y <= innerHeight - 8;
  }

  // Move focus to the About title before the character button is hidden or disabled under it.
  function releaseFocus() {
    if (document.activeElement !== actor) return;
    if (!title.hasAttribute('tabindex')) title.tabIndex = -1;
    title.focus({ preventScroll: true });
  }

  function measureField() {
    if (view.hidden) {
      hovered = false;
      pointer = null;
      visitorNear = false;
      updatePlayback();
      return;
    }

    preloadSheets();
    const area = roam.getBoundingClientRect();
    cacheGeometry(area);
    const size = actor.offsetWidth;
    const clearance = Math.ceil(size * .53) + 5;
    const relative = (box) => ({
        left: Math.floor(box.left - area.left),
        right: Math.ceil(box.right - area.left),
        top: Math.floor(box.top - area.top),
        bottom: Math.ceil(box.bottom - area.top),
    });
    const bio = relative(profile.getBoundingClientRect());
    const cards = relative(expertise.getBoundingClientRect());
    const cardBoxes = [...expertise.querySelectorAll('details')].map((card) => relative(card.getBoundingClientRect()));
    const inkRects = (element) => {
      const range = document.createRange();
      range.selectNodeContents(element);
      return [...range.getClientRects()].map(relative);
    };
    const heading = relative(title.getBoundingClientRect());
    const headingLines = inkRects(title);
    const headingInk = { ...heading, right: Math.max(heading.left, ...headingLines.map((line) => line.right)) };
    const bounds = { left: clearance, right: Math.floor(area.width) - clearance, top: clearance, bottom: Math.floor(area.height) - clearance };
    // The closing "Next" link is the far edge of the floor: the character stands on top of it, never over it.
    const next = nextLink ? relative(nextLink.getBoundingClientRect()) : null;
    const ground = next ? next.top : Math.floor(area.height);
    const floorBottom = Math.min(bounds.bottom, ground - clearance);
    const mobile = mobileLayout.matches;
    const key = JSON.stringify([size, bounds, bio, cards, cardBoxes, headingLines, next, mobile, preference.matches]);
    if (field?.key === key) {
      updatePlayback();
      return;
    }

    const obstacles = [bio, cards, next].filter(Boolean).map(({ left, right, top, bottom }) => ({
      left: left - clearance,
      right: right + clearance,
      top: top - clearance,
      bottom: bottom + clearance,
    }));
    const zones = [];
    function addZone(id, left, top, right, bottom) {
      left = Math.max(left, bounds.left) + 1;
      right = Math.min(right, bounds.right) - 1;
      top = Math.max(top, bounds.top) + 1;
      bottom = Math.min(bottom, bounds.bottom) - 1;
      if (right > left && bottom > top) zones.push({ id, left, right, top, bottom });
    }
    const span = bounds.right - bounds.left;
    for (const [id, top, bottom] of [
      ['between', bio.bottom + clearance, cards.top - clearance],
      ['below', cards.bottom + clearance, floorBottom],
    ]) {
      for (let group = 0; group < 3; group++) {
        addZone(id + group, bounds.left + span * group / 3, top, bounds.left + span * (group + 1) / 3, bottom);
      }
    }
    const middle = (cards.top + cards.bottom) / 2;
    addZone('edge-high', cards.right + clearance, cards.top - clearance - 5, bounds.right, middle);
    addZone('edge-low', cards.right + clearance, middle, bounds.right, cards.bottom + clearance + 5);
    if (!mobile) {
      const center = (bio.top + bio.bottom) / 2;
      const left = bio.right + clearance;
      const midX = (left + bounds.right) / 2;
      for (const [row, top, bottom] of [['high', bio.top, center], ['low', center, bio.bottom + clearance]]) {
        addZone('beside-' + row + '-near', left, top, midX, bottom);
        addZone('beside-' + row + '-far', midX, top, bounds.right, bottom);
      }
    }

    if (field && field.mobile !== mobile) position = null;
    field = { key, bounds, obstacles, zones, size, mobile, ground, floorBottom };
    const ink = [...profile.querySelectorAll('p, a, button')].flatMap(inkRects);
    field.peeks = findPeekSpots(cardBoxes, cards, headingInk, [...ink, ...headingLines], clearance);
    field.cardGames = findCardGames(cardBoxes, cards, clearance);
    field.nameHop = findNameHop(measureHeading(area), ink, area);
    field.playSpace = findPlaySpace(area, cards, heading);
    if (peek || nameHop) {
      if (nameHop?.kind === 'letters') {
        playPass = 0;
        nextNameHopAt = simulationTime + 350;
      }
      peek = null;
      nameHop = null;
      position = null;
    }
    if (trip && (trip.scene || !pathClear(trip.points))) {
      trip = null;
      restTime = 0;
    }
    if (!position || !pointClear(position)) {
      trip = null;
      restTime = 0;
      restDuration = 2400;
      activityIndex = 0;
      lookingAtStop = false;
      facing = 1;
      depthScale = 1;
      recentStops.length = 0;
      const start = mobile
        ? { x: bounds.left + span * .18, y: (floorBottom + cards.bottom + clearance) / 2 }
        : { x: bio.right + clearance + 12, y: Math.max(bounds.top, (heading.top + heading.bottom) / 2) };
      if (pointClear(start)) {
        position = start;
        recentStops.push({ id: zones.find((zone) => contains(zone, start))?.id, point: start });
      } else {
        const open = zones.find((zone) => pointClear({ x: (zone.left + zone.right) / 2, y: (zone.top + zone.bottom) / 2 }));
        position = open ? { x: (open.left + open.right) / 2, y: (open.top + open.bottom) / 2 } : null;
        if (open) recentStops.push({ id: open.id, point: position });
      }
    }
    if (!position) releaseFocus();
    actor.hidden = !position;
    sprite.parentElement.hidden = !position;
    updatePlayback();
  }

  function planTrip(id, end, spot) {
    if (distance(position, end) < 2) return null;
    const path = routeAroundContent(position, end);
    if (!path) return null;
    const points = roundRoute(path);
    const distances = [0];
    for (let index = 1; index < points.length; index++) {
      distances.push(lastOf(distances) + distance(points[index - 1], points[index]));
    }
    const length = lastOf(distances);
    const hasVertical = points.some((point, index) => index &&
      Math.abs(point.y - points[index - 1].y) > distance(points[index - 1], point) * .26);
    const fast = hasVertical || (!spot && length > field.size * 1.55 && Math.random() < .58);
    const speed = field.size * (fast ? 1.5 : .9);
    return {
      id, scene: spot, points, distances, length, fast, speed, time: 0, strideTime: 0, traveled: 0,
      duration: Math.max(700, length / speed * 1000),
      gait: 'walking',
    };
  }

  function goingUp(a, b) {
    return a.y - b.y > distance(a, b) * .26;
  }

  function easeToFullSize(delta) {
    depthScale += (1 - depthScale) * Math.min(1, delta / 220);
  }

  function playingCardGame() {
    return Boolean(peek?.spot.game || trip?.scene?.game);
  }

  function playCardGame() {
    if (!pointClear(position)) return false;
    const candidates = field.cardGames.filter(({ entry, exit }) => sceneIsVisible(entry) && sceneIsVisible(exit));
    candidates.sort((a, b) => distance(position, a.entry) - distance(position, b.entry));
    for (const spot of candidates) {
      if (distance(position, spot.entry) < 2) {
        trip = null;
        startPeek(spot);
        return true;
      }
      const approach = planTrip(spot.id, spot.entry, spot);
      if (!approach) continue;
      approach.duration = Math.max(380, approach.duration * .65);
      approach.speed /= .65;
      approach.fast = true;
      trip = approach;
      return true;
    }
    return false;
  }

  function chooseTrip() {
    const hop = field.nameHop;
    if (hop && !hop.beside && canStartNameHop()) {
      const planned = planTrip(hop.id, hop.entry, hop);
      if (planned) return planned;
      nextNameHopAt = simulationTime + 3500;
    }
    const floor = field.playSpace;
    const kind = routineLength[playPass];
    if (floor && kind !== 'letters' && simulationTime >= nextNameHopAt && sceneIsVisible(floor.entry) &&
        readySheets.has(sheets.routine) &&
        (kind !== 'markers' || readySheets.has(sheets.skater) || unavailableSheets.has(sheets.skater))) {
      const spot = { id: 'equipment', kind, ...floor };
      if (distance(position, spot.entry) < 2) {
        startEquipment(spot);
        return null;
      }
      const planned = planTrip(spot.id, spot.entry, spot);
      if (planned) return planned;
    }
    if (floor && field.mobile && simulationTime >= nextGreetingAt && readySheets.has(sheets.greet) &&
        (kind !== 'letters' || !headingVisible)) {
      const { bounds, size } = field;
      const inset = size * .17;
      const entry = { x: greetingSide < 0 ? bounds.left + inset : bounds.right - inset, y: floor.entry.y };
      if (sceneIsVisible(entry)) {
        const spot = { id: 'greeting', entry, direction: -greetingSide };
        if (distance(position, entry) < 2) {
          startGreeting(spot);
          return null;
        }
        const planned = planTrip(spot.id, entry, spot);
        if (planned) return planned;
      }
    }
    if (simulationTime >= nextPeekAt) {
      const alternatives = field.peeks.filter((spot) => spot.id !== lastPeek);
      const spots = alternatives.length ? alternatives : [...field.peeks];
      const edgeIndex = lastPeek ? -1 : spots.findIndex((spot) => spot.id === 'page-edge');
      if (edgeIndex >= 0) {
        const [edge] = spots.splice(edgeIndex, 1);
        const planned = planTrip(edge.id, edge.entry, edge);
        if (planned) return planned;
      }
      while (spots.length) {
        const [spot] = spots.splice(Math.floor(Math.random() * spots.length), 1);
        const planned = planTrip(spot.id, spot.entry, spot);
        if (planned) return planned;
      }
      nextPeekAt = simulationTime + 4500;
    }
    const fresh = [];
    const visited = [];
    for (const zone of field.zones) {
      const options = recentStops.some((stop) => stop.id === zone.id) ? visited : fresh;
      options.push(zone);
    }
    for (const options of [fresh, visited]) {
      while (options.length) {
        const [zone] = options.splice(Math.floor(Math.random() * options.length), 1);
        const end = { x: randomBetween(zone.left, zone.right), y: randomBetween(zone.top, zone.bottom) };
        if (distance(position, end) < field.size * .5 || !pointClear(end)) continue;
        if (recentStops.some((stop) => distance(stop.point, end) < field.size * .35)) continue;
        const planned = planTrip(zone.id, end);
        if (planned) return planned;
      }
    }
    return null;
  }

  function startPeek(spot) {
    const steps = spot.game ? cardGameSteps(spot) : [
      { from: spot.entry, to: spot.hide, duration: 680, pose: 'walking' },
      { from: spot.hide, to: spot.lean, duration: 490, pose: 'peeking' },
      { from: spot.lean, to: spot.lean, duration: 910, pose: 'peeking' },
      { from: spot.lean, to: spot.exit, duration: 640, pose: 'walking' },
    ];
    peek = { spot, steps, index: 0, time: 0 };
    lastPeek = spot.id;
    nextPeekAt = simulationTime + randomBetween(16500, 23000);
  }

  function cardGameSteps({ entry, hide, cross, lean, exit, scale }) {
    const direction = Math.sign(cross.x - hide.x);
    return [
      { from: entry, to: hide, duration: 490, pose: 'hopCrouch', phase: 'ducking', direction, fromScale: depthScale, scale },
      { from: hide, to: cross, duration: Math.min(890, 390 + distance(hide, cross)), pose: 'walking', phase: 'hiding', direction, scale },
      { from: cross, to: lean, duration: 420, pose: 'peeking', phase: 'peeking', direction: -direction, scale },
      { from: lean, to: lean, duration: 500, pose: 'peeking', phase: 'peeking', direction: -direction, scale },
      { from: lean, to: exit, duration: 320, pose: 'walking', direction: -direction, fromScale: scale, scale: 1 },
      ...plantedTurn(exit, -direction, 1),
      { from: exit, to: exit, duration: 620, pose: 'frontWave', direction: -direction, scale: 1 },
      { from: exit, to: exit, duration: 215, pose: 'frontStand', direction: -direction, scale: 1 },
    ];
  }

  function updatePeek(delta) {
    const step = peek.steps[peek.index];
    peek.time = Math.min(peek.time + delta, step.duration);
    const t = peek.time / step.duration;
    const progress = ease(t);
    position = between(step.from, step.to, progress);
    if (step.scale) {
      const start = step.fromScale ?? step.scale;
      depthScale = start + (step.scale - start) * progress;
    } else {
      easeToFullSize(delta);
    }
    if (step.to.x !== step.from.x) facing = step.to.x < step.from.x ? -1 : 1;
    if (t < 1) return;
    peek.index++;
    peek.time = 0;
    if (peek.index < peek.steps.length) return;
    peek = null;
    restTime = 0;
    restDuration = randomBetween(1250, 2000);
    activityIndex = (activityIndex + 1) % activities.length;
  }

  function canStartNameHop() {
    return routineLength[playPass] === 'letters' && headingVisible && simulationTime >= nextNameHopAt &&
      readySheets.has(sheets.hop) &&
      [sheets.routine, sheets.climb, sheets.greet].every((sheet) => readySheets.has(sheet) || unavailableSheets.has(sheet)) &&
      document.activeElement !== actor;
  }

  function appendJump(steps, { from, to, lift }, scale, poses, settle = 0) {
    steps.push(
      { from, to: from, duration: 100, pose: poses[0], scale },
      { from, to, lift, duration: 350, pose: poses[1], scale },
      { from: to, to, duration: 230, pose: poses[2], scale, landing: true },
    );
    if (settle) steps.push({ from: to, to, duration: settle, pose: poses[3] ?? poses[2], scale, planted: !poses[3] });
  }

  function startScene(kind, steps, extra = {}) {
    nameHop = { kind, steps, index: 0, time: 0, height: 0, opacity: 1, ...extra };
    lookingAtStop = false;
    updateNameHop(0);
  }

  function advancePlayPass() {
    playPass = (playPass + 1) % routineLength.length;
    if (playPass === 0) laps++;
    nextNameHopAt = simulationTime + randomBetween(6900, 9400);
  }

  // The shared grip width keeps both palms on their contact points as the torso rises.
  const handPositions = [
    [.694, .145, .086], [.565, .144, .119], [.509, .423, .114],
    [.495, .576, .113], [.506, .684, .198],
  ];
  const pinnedWidth = .115;
  const climbPoses = ['climbReach', 'climbHang', 'climbPull', 'climbPress', 'climbKnee'];
  const letterPoses = ['hopCrouch', 'hopAir', 'hopLand'];
  const frontJump = ['squatLoad', 'squatSpring', 'squatLand'];
  const skaterPoses = ['boundLoad', 'boundAir', 'boundLand', 'boundBalance'];

  function climbPosition(anchor, index, scale, direction) {
    const [x, y, width] = handPositions[index];
    const [dx, dy] = registrationFor(sheets.climb, index);
    const stretch = pinnedWidth / width;
    const px = field.size * scale;
    const feet = {
      x: anchor.x - ((x - .5) * stretch + dx) * px * direction,
      y: anchor.y + (.93 - y - dy) * px,
    };
    return { feet, stretch };
  }

  function appendClimb(steps, first, anchor, scale) {
    const direction = Math.sign(anchor.x - first.from.x) || -1;
    const contacts = climbPoses.map((_, index) => climbPosition(anchor, index, scale, direction).feet);
    steps.push(
      ...plantedTurn(first.from, direction, scale),
      { from: first.from, to: first.from, duration: 100, pose: 'hopCrouch', scale },
      { from: first.from, to: contacts[0], lift: first.lift * .7, duration: 350,
        pose: 'climbReach', scale, direction, stretch: pinnedWidth / handPositions[0][2], climbing: true },
    );
    for (const [from, to, duration] of [
      [0, 1, 110], [1, 1, 220], [1, 2, 260], [2, 3, 170], [3, 4, 175],
    ]) {
      steps.push({ from: contacts[from], to: contacts[to], pose: climbPoses[from], duration,
        scale, direction, grip: { anchor, from, to }, climbing: true });
    }
    steps.push(
      { from: contacts[4], to: first.to, duration: 230, pose: 'climbFinish', scale, direction, climbing: true },
      { from: first.to, to: first.to, duration: 230, pose: 'climbFinish', scale, direction, landing: true },
      { from: first.to, to: first.to, duration: 155, pose: 'climbFinish', scale, direction, planted: true },
    );
  }

  function startNameHop({ beside, takeoff, scale, legs, grip }) {
    const origin = { x: position.x, y: position.y + field.size * feetOffset };
    const originalScale = depthScale;
    const approach = Math.max(280, distance(origin, takeoff) * 2.2);
    const steps = beside ? [
      { from: origin, to: origin, duration: 150, pose: activities[activityIndex], fade: 'out', scale: originalScale },
      { from: takeoff, to: takeoff, duration: 160, pose: 'hopBalance', fade: 'in', scale },
    ] : [
      { from: origin, to: takeoff, duration: approach, pose: 'walking', fromScale: originalScale, scale },
    ];
    const last = legs.length - 1;
    for (const [index, leg] of legs.entries()) {
      const { from, to } = leg;
      if (index === 0 && grip && readySheets.has(sheets.climb)) {
        appendClimb(steps, leg, grip, scale);
      } else {
        const facingFront = index > 0 && readySheets.has(sheets.routine);
        appendJump(steps, leg, scale, facingFront ? frontJump : letterPoses, 165);
      }
      if (index !== last - 1) continue;
      const incoming = Math.sign(to.x - from.x) || facing;
      const outgoing = Math.sign(legs[last].to.x - to.x) || incoming;
      const frontWave = readySheets.has(sheets.greet);
      steps.push(...plantedTurn(to, incoming, scale),
        { from: to, to, pose: frontWave ? 'frontWave' : 'lookGaze', duration: frontWave ? 620 : 180, direction: incoming, scale },
        { from: to, to, pose: 'frontStand', duration: 215, direction: incoming, scale },
        ...plantedTurn(to, outgoing, scale));
    }
    const end = lastOf(legs).to;
    if (beside) {
      steps.push(
        { from: end, to: end, duration: 170, pose: 'hopBalance', fade: 'out', scale },
        { from: origin, to: origin, duration: 170, pose: activities[activityIndex], fade: 'in', scale: originalScale },
      );
    } else {
      steps.push({ from: takeoff, to: origin, duration: approach, pose: 'walking', fromScale: scale, scale: originalScale });
      const jog = { x: position.x, y: position.y + field.size * .48 };
      if (readySheets.has(sheets.downhill) && readySheets.has(sheets.routine) && pathClear([position, jog])) {
        const ground = { x: jog.x, y: jog.y + field.size * feetOffset };
        steps.push(
          { from: origin, to: ground, duration: 480, pose: 'runningDown', direction: 1, scale: originalScale },
          { from: ground, to: ground, duration: 500, pose: 'lookGaze', direction: 1, scale: originalScale },
        );
      }
    }
    advancePlayPass();
    startScene('letters', steps);
  }

  function startEquipment({ kind, x, y, left, right, scale }) {
    const { size } = field;
    const prop = { kind, x, y, width: size * .55, height: size * .20 };
    const steps = [];
    if (kind === 'box') {
      const top = { x, y: y - prop.height };
      appendJump(steps, { from: left, to: top, lift: size * .30 }, scale, frontJump, 210);
      steps.push(
        { from: top, to: right, duration: 460, pose: 'walking', scale },
        { from: right, to: right, duration: 240, pose: 'lookGaze', scale },
      );
    } else {
      const markers = kind === 'markers';
      const poses = markers && readySheets.has(sheets.skater) ? skaterPoses : frontJump;
      if (markers) {
        prop.width = right.x - left.x + size * .26;
        prop.height = size * .085;
      }
      appendJump(steps, { from: left, to: right, lift: size * (markers ? .29 : .43) }, scale, poses, 250);
      appendJump(steps, { from: right, to: left, lift: size * (markers ? .26 : .40) }, scale, poses, 250);
    }
    advancePlayPass();
    startScene(kind, steps, { prop });
  }

  function startGreeting({ entry, direction }) {
    const point = { x: entry.x, y: entry.y + field.size * feetOffset };
    const steps = [
      { from: point, to: point, pose: 'frontWave', duration: 620, direction, scale: 1 },
      { from: point, to: point, pose: 'frontStand', duration: 2200, direction, scale: 1 },
    ];
    greetingSide *= -1;
    nextGreetingAt = simulationTime + 8000;
    startScene('greeting', steps, { interactive: true, direction });
  }

  function updateNameHop(delta) {
    nameHop.time += delta;
    while (nameHop.time >= nameHop.steps[nameHop.index].duration) {
      nameHop.time -= nameHop.steps[nameHop.index].duration;
      nameHop.index++;
      if (nameHop.index < nameHop.steps.length) continue;
      nameHop = null;
      restTime = 0;
      restDuration = 1800;
      activityIndex = (activityIndex + 1) % activities.length;
      return;
    }
    const step = nameHop.steps[nameHop.index];
    const t = nameHop.time / step.duration;
    const { feet, height } = hopPosition(step.from, step.to, step.lift ?? 0, t);
    position = { x: feet.x, y: feet.y - field.size * feetOffset - height };
    nameHop.height = height;
    nameHop.opacity = step.fade === 'in' ? t : step.fade === 'out' ? 1 - t : 1;
    const startScale = step.fromScale ?? step.scale;
    depthScale = startScale + (step.scale - startScale) * t;
    if (step.to.x !== step.from.x) facing = step.to.x < step.from.x ? -1 : 1;
  }

  function updatePosition(delta) {
    if (nameHop) {
      updateNameHop(delta);
      return;
    }
    if (peek) {
      updatePeek(delta);
      return;
    }
    if (!trip) {
      const tired = laps >= lapsBeforeRest || simulationTime >= settleAt;
      if (!tired && field.nameHop?.beside && canStartNameHop()) {
        startNameHop(field.nameHop);
        return;
      }
      easeToFullSize(delta);
      restTime += delta;
      if (restTime >= restDuration) {
        if (tired) {
          settleDown();
          return;
        }
        trip = chooseTrip();
        if (!trip) restDuration = restTime + 650;
      }
      return;
    }

    if (trip.restart !== undefined) {
      const before = trip.restart / resumeDuration;
      trip.restart = Math.min(resumeDuration, trip.restart + delta);
      delta *= (ease(before) + ease(trip.restart / resumeDuration)) / 2;
      if (trip.restart === resumeDuration) delete trip.restart;
    }
    if (moveTrip(delta)) {
      lookingAtStop = true;
      recentStops.push({ id: trip.id, point: position });
      if (recentStops.length > 3) recentStops.shift();
      const scene = trip.scene;
      if (scene?.id === 'name-hop' && canStartNameHop()) {
        startNameHop(scene);
        trip = null;
        return;
      }
      if (scene && !['name-hop', 'equipment', 'greeting'].includes(scene.id)) {
        startPeek(scene);
        trip = null;
        return;
      }
      if (scene?.id === 'equipment' && sceneIsVisible(scene.entry)) {
        startEquipment(scene);
        trip = null;
        return;
      }
      if (scene?.id === 'greeting' && sceneIsVisible(scene.entry)) {
        startGreeting(scene);
        trip = null;
        return;
      }
      restTime = 0;
      restDuration = randomBetween(1750, 2650);
      activityIndex = (activityIndex + 1) % activities.length;
      trip = null;
    }
  }

  function moveTrip(delta) {
    trip.time = Math.min(trip.duration, trip.time + delta);
    const progress = trip.time / trip.duration;
    // Smoothstep starts and finishes at zero speed. Distance, rather than clock time, drives each footfall.
    const traveled = trip.length * ease(progress);
    const index = Math.max(1, trip.distances.findIndex((length) => length >= traveled));
    const a = trip.points[index - 1];
    const b = trip.points[index];
    const segment = trip.distances[index] - trip.distances[index - 1];
    position = between(a, b, segment ? (traveled - trip.distances[index - 1]) / segment : 0);
    const dx = b.x - a.x;
    const strideTime = traveled / trip.speed * 1000;
    // Change gait and facing on the same distance-based beat as the sprite frames.
    if (!trip.traveled || Math.floor(strideTime / poseInterval) !== Math.floor(trip.strideTime / poseInterval)) {
      if (goingUp(a, b)) {
        trip.gait = Math.abs(dx) < segment * .29 ? 'runningOverhead' : 'runningRear';
      } else if (goingUp(b, a) && readySheets.has(sheets.downhill)) {
        trip.gait = Math.abs(dx) < segment * .29 ? 'runningDown' : 'runningDiagonal';
      } else {
        trip.gait = trip.fast && Math.abs(dx) > segment * .8 ? 'runningSide' : 'walking';
      }
      if (Math.abs(dx) > .75) facing = dx < 0 ? -1 : 1;
    }
    if (trip.gait === 'runningRear') {
      depthScale = Math.max(.76, depthScale - (traveled - trip.traveled) / (field.size * 7));
    } else if (trip.gait !== 'runningOverhead') {
      easeToFullSize(delta);
    }
    trip.traveled = traveled;
    trip.strideTime = strideTime;
    return progress === 1;
  }

  const waveDuration = animations.waving.times.reduce((total, duration) => total + duration, 0);

  function turnSteps(direction) {
    const poses = readySheets.has(sheets.turn)
      ? ['eyesLead', 'headFollows', 'shouldersFollow'] : ['frontStand', 'lookTurn', 'lookTurn'];
    return poses.map((pose, index) => ({ pose, direction, duration: [110, 115, 135][index] }));
  }

  function plantedTurn(point, direction, scale) {
    return turnSteps(direction).map((step) => ({ ...step, from: point, to: point, scale }));
  }

  function beginGesture(steps, { complete, waking = false, idle = false, stop = true } = {}) {
    const moving = stop && trip && !nameHop && !peek;
    const braking = moving ? gesture?.braking ?? 0 : brakeDuration;
    const brakeRate = moving && trip.restart !== undefined ? ease(trip.restart / resumeDuration) : 1;
    gesture = { steps, index: 0, time: 0, braking, brakeRate, complete, waking, idle };
  }

  function updateGesture(delta) {
    if (gesture.idle && !sceneIsVisible(position)) return;
    if (!trip) gesture.braking = brakeDuration;
    if (gesture.braking < brakeDuration) {
      const before = gesture.braking;
      const elapsed = Math.min(delta, brakeDuration - before);
      gesture.braking += elapsed;
      const average = 1 - (ease(before / brakeDuration) + ease(gesture.braking / brakeDuration)) / 2;
      moveTrip(elapsed * average * gesture.brakeRate);
      delta -= elapsed;
      if (gesture.braking < brakeDuration) return;
    }
    gesture.time += delta;
    while (gesture.time >= gesture.steps[gesture.index].duration) {
      gesture.time -= gesture.steps[gesture.index].duration;
      if (++gesture.index < gesture.steps.length) continue;
      const complete = gesture.complete;
      gesture = null;
      if (trip) trip.restart = 0;
      complete?.();
      return;
    }
  }

  function startWave(direction, { front = false, waking = false, turned = false } = {}) {
    const pose = front || nameHop?.interactive ? 'frontWave' : 'waving';
    const steps = turned ? [] : turnSteps(direction);
    if (waking) steps.unshift({ pose: 'yawnRelease', duration: 95, direction: 1 });
    const waveDirection = front ? 1 : direction;
    steps.push(
      { pose, duration: pose === 'frontWave' ? 620 : waveDuration, direction: waveDirection },
      { pose: front ? 'frontStand' : 'shouldersFollow', duration: 215, direction: waveDirection },
    );
    if (trip && waveDirection !== facing) steps.push(...turnSteps(facing).slice(0, 2));
    beginGesture(steps, { waking, stop: !waking && !turned });
  }

  function interact(direction, activate = false) {
    direction ||= facing;
    idleTime = 0;
    if (resting) {
      // Approaching gets a wave from the seat; clicking wakes the character for another pass.
      if (activate) {
        resting = false;
        hovered = false;
        laps = 0;
        settleAt = simulationTime + playTime;
      }
      if (gesture) return activate;
      startWave(direction, { front: true, waking: true });
      return true;
    }
    if (sleepy || gesture?.idle) {
      sleepy = null;
      startWave(direction, { front: true, waking: true });
      return true;
    }
    if (gesture?.waking || playingCardGame() || (nameHop && !nameHop.interactive)) return false;
    if (activate) {
      hovered = false;
      beginGesture(turnSteps(direction), { complete: () => {
        if (!peek && playCardGame()) nameHop = null;
        else startWave(direction, { front: true, turned: true });
      } });
    } else {
      if (gesture || nameHop || peek) return false;
      startWave(direction);
    }
    return true;
  }

  function noticeVisitor() {
    const reach = Math.max(44, field.size * .94) * (visitorNear ? 1.2 : 1);
    const wasNear = visitorNear;
    visitorNear = Boolean(pointer && distance(pointer, position) <= reach);
    if (visitorNear && !wasNear) return interact(Math.sign(pointer.x - position.x));
    return false;
  }

  function updateSleepyRoutine(delta) {
    if (sleepy) {
      if (!sceneIsVisible(position)) return true;
      sleepy.time += delta;
      while (sleepy.time >= sleepyRoutine[sleepy.index][1]) {
        sleepy.time -= sleepyRoutine[sleepy.index][1];
        if (++sleepy.index === sleepyRoutine.length) {
          const settling = sleepy.settling;
          sleepy = null;
          if (!settling) return false;
          resting = true;
          return true;
        }
      }
      return true;
    }
    if (idleTime === Infinity || visitorNear || hovered || peek || !sceneIsVisible(position)) return false;
    idleTime += delta;
    if (idleTime < idleDelay || nameHop || playingCardGame() || !readySheets.has(sheets.sleepy)) return false;
    // A new interaction must re-arm the timer after each routine.
    idleTime = Infinity;
    beginGesture(turnSteps(facing), { idle: true, complete: () => { sleepy = { index: 0, time: 0 }; } });
    return true;
  }

  // End of the pass: turn, yawn, stretch, and sit. The seated pose holds until someone clicks the character.
  function settleDown() {
    restTime = 0;
    lookingAtStop = false;
    if (!readySheets.has(sheets.sleepy)) {
      resting = true;
      return;
    }
    beginGesture(turnSteps(facing), { idle: true, complete: () => { sleepy = { index: 0, time: 0, settling: true }; } });
  }

  function drawEquipment(prop) {
    if (!prop) {
      equipment.removeAttribute('data-kind');
      return;
    }
    if (equipment.dataset.kind === prop.kind) return;
    for (const coordinate of ['x', 'y', 'width', 'height']) {
      equipment.style.setProperty('--equipment-' + coordinate, prop[coordinate] + 'px');
    }
    equipment.style.setProperty('--marker-width', field.size * .26 + 'px');
    equipment.dataset.kind = prop.kind;
  }

  function stepTime(step, time) {
    const regularWalk = step.pose === 'walking';
    if (!regularWalk && !step.pose.startsWith('running')) return time;
    const traveled = distance(step.from, step.to) * ease(time / step.duration);
    return traveled / (field.size * (regularWalk ? .9 : 1.5)) * 1000;
  }

  function setPoseMotion(layer, { direction, width = 1, height = 1, x = 0, y = 0, tilt = 0 }) {
    setStyle(layer, '--facing', direction);
    setStyle(layer, '--body-width', width);
    setStyle(layer, '--body-height', height);
    setStyle(layer, '--body-x', x * 100 + '%');
    setStyle(layer, '--body-y', y * 100 + '%');
    setStyle(layer, '--hop-tilt', tilt + 'deg');
  }

  function drawGrip(layer, index, step) {
    const { direction, scale } = step;
    const { feet, stretch } = climbPosition(step.grip.anchor, index, scale, direction);
    const px = field.size * scale;
    const worldFootY = position.y + field.size * feetOffset;
    // Rescale about the palms as the feet rise so both hands keep their shared anchor and spacing.
    const height = 1 + (worldFootY - feet.y) / (px * (.93 - handPositions[index][1]));
    showFrame(climbPoses[index], 0, direction, layer);
    setPoseMotion(layer, { direction, width: stretch, height, x: (feet.x - position.x) / px });
  }

  function landingHeight(t) {
    return t < .30 ? 1 - .08 * ease(t / .30) : .92 + .14 * ease((t - .30) / .70);
  }

  function drawPlantedShoes(pose, time, direction, yOffset, height) {
    // The ankle cut stays in the same place while the body flexes over the planted shoes.
    const sole = .93 - yOffset;
    const ankle = .14;
    setStyle(sprite, 'clip-path', `inset(0 0 ${(1 - sole + ankle / height) * 100}% 0)`);
    showFrame(pose, time, direction, blend);
    setStyle(blend, 'clip-path', `inset(${(sole - ankle) * 100}% 0 0 0)`);
    setStyle(blend, 'opacity', 1);
    setPoseMotion(blend, { direction });
    setHidden(blend, false);
  }

  function draw() {
    const playing = playingCardGame();
    const braking = gesture && gesture.braking < brakeDuration;
    const cue = gesture && !braking ? gesture.steps[gesture.index] : null;
    const seated = hovered && !gesture && !sleepy && !playing;
    const step = gesture ? null : nameHop?.steps[nameHop.index] ?? peek?.steps[peek.index];
    const stopPose = lookingAtStop && restTime < 520 && readySheets.has(sheets.routine) ? 'lookGaze' : activities[activityIndex];
    const sleepyPose = sleepy && sleepyRoutine[sleepy.index][0];
    const restingPose = resting && !gesture ? 'seated' : null;
    const pose = cue?.pose ?? sleepyPose ?? restingPose ?? (seated ? 'seated' : step?.pose ?? trip?.gait ?? stopPose);
    const direction = cue?.direction ?? step?.direction ??
      (sleepy || restingPose || pose === 'runningOverhead' || pose === 'runningDown' ? 1 : facing);
    // Keep the eyes open while leaning around the edge, then blink during the hold.
    const peekTime = peek?.index === 1 && !playing ? 0 : peek?.time;
    const elapsed = nameHop?.time ?? peekTime ?? 0;
    const time = cue ? gesture.time : seated || restingPose ? 0
      : sleepy?.time ?? (step ? stepTime(step, elapsed) : trip?.strideTime ?? restTime);
    setStyle(roam, '--actor-x', position.x + 'px');
    setStyle(roam, '--actor-y', position.y + 'px');
    setStyle(roam, '--actor-scale', depthScale.toFixed(3));
    setStyle(roam, '--actor-opacity', String(nameHop?.opacity ?? 1));
    const hopHeight = nameHop?.height ?? 0;
    setStyle(roam, '--shadow-drop', hopHeight / depthScale + 'px');
    setStyle(roam, '--shadow-opacity', step?.climbing ? '0' : (.20 * depthScale * (1 - hopHeight / field.size)).toFixed(3));
    setStyle(roam, '--peek-cut', (peek?.spot.cut ?? 0) + 'px');
    const progress = step ? elapsed / step.duration : 0;
    if (step?.grip) {
      setStyle(sprite, 'clip-path', '');
      const alpha = ease(progress);
      setHidden(blend, step.grip.from === step.grip.to || alpha === 0);
      drawGrip(sprite, step.grip.from, step);
      setStyle(sprite, 'opacity', blend.hidden ? 1 : 1 - alpha);
      if (!blend.hidden) {
        setStyle(blend, 'clip-path', '');
        drawGrip(blend, step.grip.to, step);
        setStyle(blend, 'opacity', alpha);
      }
    } else {
      setStyle(sprite, 'opacity', 1);
      const { yOffset } = showFrame(pose, time, direction);
      const height = step?.landing ? landingHeight(progress) : step?.planted ? 1.06 : 1;
      const tilt = step?.wobble ? Math.sin(time / 29) * Math.sin(Math.PI * progress) * 4 : 0;
      setPoseMotion(sprite, { direction, width: step?.stretch, height, y: yOffset * (height - 1), tilt });
      if (step?.landing || step?.planted) {
        drawPlantedShoes(pose, time, direction, yOffset, height);
      } else {
        setStyle(sprite, 'clip-path', '');
        setHidden(blend, true);
      }
    }
    let state = 'active';
    if (preference.matches) state = 'still';
    else if (gesture) state = braking ? 'braking' : pose;
    else if (restingPose) state = 'resting';
    else if (playing) state = step?.phase ?? (peek ? pose : 'approaching');
    else if (seated || sleepy) state = pose;
    else if (nameHop) state = step?.grip ? 'gripping' : step?.landing || step?.planted ? 'landing' : 'name-hop';
    else if (step) state = pose === 'peeking' ? 'peeking' : 'sneaking';
    if (roam.dataset.characterState !== state) roam.dataset.characterState = state;
    const scene = playing ? 'card-game' : sleepy || gesture?.idle ? 'idle-routine' : nameHop?.kind ?? peek?.spot.id ?? '';
    if (roam.dataset.characterScene !== scene) roam.dataset.characterScene = scene;
    drawEquipment(nameHop?.prop);

    const tuckedAway = peek && ((peek.index === 0 && peek.time > 480) || (peek.index === 1 && peek.time < 170));
    const locked = playing || Boolean(nameHop && !nameHop.interactive);
    roam.toggleAttribute('data-character-locked', locked);
    const tabIndex = locked || tuckedAway ? -1 : 0;
    if (actor.tabIndex !== tabIndex) actor.tabIndex = tabIndex;
    const label = resting ? 'Wake the character to play again' : actorLabel;
    if (actor.getAttribute('aria-label') !== label) actor.setAttribute('aria-label', label);
  }

  function canPlay() {
    return inView && !view.hidden && !document.hidden && !preference.matches &&
      (!hovered || gesture || playingCardGame()) && (!resting || gesture);
  }

  function tick(now) {
    if (preference.matches) {
      applyPreference();
      return;
    }
    if (!canPlay()) return;
    if (previousTime) {
      const delta = Math.min(50, now - previousTime);
      simulationTime += delta;
      if (gesture) {
        updateGesture(delta);
      } else if (!updateSleepyRoutine(delta)) {
        updatePosition(delta);
      }
      noticeVisitor();
    }
    previousTime = now;
    draw();
    if (canPlay()) frame = requestAnimationFrame(tick);
  }

  function updatePlayback() {
    cancelAnimationFrame(frame);
    previousTime = 0;
    if (view.hidden) return;
    if (!position) {
      roam.dataset.characterState = preference.matches ? 'still' : 'inactive';
      roam.dataset.characterScene = '';
      roam.removeAttribute('data-character-locked');
      drawEquipment();
      return;
    }
    draw();
    if (canPlay()) frame = requestAnimationFrame(tick);
  }

  function trackVisitor(point) {
    pointer = { x: point.x - (roamLeft - scrollX), y: point.y - (roamTop - scrollY) };
    return noticeVisitor();
  }

  actor.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'touch' || nameHop || peek || playingCardGame() || preference.matches) return;
    const point = { x: event.clientX, y: event.clientY };
    if (releasedAt && distance(releasedAt, point) < 3) return;
    hoverOrigin = point;
    hovered = true;
    trackVisitor(point);
    updatePlayback();
  });

  view.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch' || preference.matches || !position) return;
    const point = { x: event.clientX, y: event.clientY };
    const leaving = hovered && event.target !== actor && distance(hoverOrigin, point) >= 3;
    if (leaving) {
      hovered = false;
      releasedAt = point;
    }
    if (trackVisitor(point) || leaving) updatePlayback();
  }, { passive: true });

  view.addEventListener('pointerleave', () => {
    pointer = null;
    visitorNear = false;
    releasedAt = null;
    if (hovered) {
      hovered = false;
      updatePlayback();
    }
  });

  actor.addEventListener('click', (event) => {
    if (!position || preference.matches) return;
    const direction = event.detail && pointer ? Math.sign(pointer.x - position.x) : facing;
    if (interact(direction, true)) updatePlayback();
  });

  document.addEventListener('scroll', () => {
    pointer = null;
    visitorNear = false;
    if (hovered && document.elementFromPoint(hoverOrigin.x, hoverOrigin.y) !== actor) {
      hovered = false;
      updatePlayback();
    }
  }, { passive: true });

  function applyPreference() {
    if (preference.matches) releaseFocus();
    actor.disabled = preference.matches;
    if (preference.matches) {
      actor.setAttribute('aria-hidden', 'true');
      position = null;
      trip = null;
      peek = null;
      nameHop = null;
      gesture = null;
      sleepy = null;
      resting = false;
      laps = 0;
      settleAt = simulationTime + playTime;
      idleTime = 0;
      pointer = null;
      visitorNear = false;
      hovered = false;
    } else {
      actor.removeAttribute('aria-hidden');
    }
    measureField();
  }

  const edgeObserver = new IntersectionObserver((entries) => {
    for (const { target, intersectionRatio } of entries) {
      if (intersectionRatio < .8 || preference.matches) {
        target.removeAttribute('data-playing');
        continue;
      }
      const pocket = target.getBoundingClientRect();
      const content = target.parentElement.querySelectorAll('a, button, summary, h1, h2, h3, h4, p, .project, .contact-card');
      const clear = [...content].every((element) => {
        if (element.closest('details:not([open])') && !element.closest('summary')) return true;
        const box = element.getBoundingClientRect();
        return box.width === 0 || box.height === 0 ||
          box.right <= pocket.left || box.left >= pocket.right || box.bottom <= pocket.top || box.top >= pocket.bottom;
      });
      target.toggleAttribute('data-playing', clear);
    }
  }, { threshold: .8 });

  for (const section of document.querySelectorAll('[data-portfolio-view]')) {
    if (section === view) continue;
    const corner = section.querySelector(':scope > .page-edge-character') ?? document.createElement('span');
    corner.className = 'page-edge-character';
    corner.setAttribute('aria-hidden', 'true');
    corner.removeAttribute('data-playing');
    section.classList.add('with-edge-character');
    if (corner.parentElement !== section) section.append(corner);
    edgeObserver.observe(corner);
    edgeCorners.push(corner);
  }

  // Re-observing delivers a fresh entry, so each corner re-checks for overlapping content.
  function recheckCorners() {
    for (const corner of edgeCorners) {
      edgeObserver.unobserve(corner);
      edgeObserver.observe(corner);
    }
  }

  let resizeFrame = 0;
  addEventListener('resize', () => {
    if (resizeFrame) return;
    resizeFrame = requestAnimationFrame(() => {
      resizeFrame = 0;
      if (!view.hidden) cacheGeometry();
      recheckCorners();
    });
  });

  view.classList.add('has-character');
  roam.hidden = false;
  const resize = new ResizeObserver(measureField);
  resize.observe(roam);
  resize.observe(profile);
  resize.observe(title);
  resize.observe(expertise);
  if (nextLink) resize.observe(nextLink);
  expertise.querySelectorAll('details').forEach((card) => resize.observe(card));
  // The name hop measures the title's glyphs, so measure again once the web font has replaced the fallback.
  document.fonts?.ready.then(() => {
    if (field) field.key = '';
    measureField();
  });
  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    updatePlayback();
  });
  observer.observe(view);
  new IntersectionObserver(([entry]) => {
    headingVisible = entry.intersectionRatio >= .6;
  }, { threshold: .6 }).observe(title);
  new MutationObserver(measureField).observe(view, { attributes: true, attributeFilter: ['hidden'] });
  preference.addEventListener('change', applyPreference);
  document.addEventListener('visibilitychange', updatePlayback);
  applyPreference();
})();
