// Full home graph: 3D on WebGL devices (needs hero-graph-core.js and hero-graph-renderer.js first), 2D otherwise.
import ForceGraph3D from 'react-force-graph-3d';
import { mountHeroGraph } from './hero-graph.jsx';

mountHeroGraph(ForceGraph3D);
