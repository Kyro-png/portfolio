import { build } from 'esbuild';
import { writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const threeBuild = new URL('.', import.meta.resolve('three/webgpu'));
const corePath = fileURLToPath(new URL('three.core.js', threeBuild));
const options = {
  absWorkingDir: root,
  bundle: true,
  format: 'iife',
  jsx: 'automatic',
  minify: true,
  legalComments: 'eof',
  write: false,
};

// Share Three's core across the classic scripts so the graph also works from file://.
const sharedThree = {
  name: 'shared-three',
  setup(builder) {
    builder.onResolve({ filter: /^\.\/three\.core\.js$/ }, (args) => {
      if (args.resolveDir !== dirname(corePath)) return;
      return { path: 'portfolioGraphCore', namespace: 'portfolio-graph' };
    });
    if (builder.initialOptions.outfile === 'hero-motion.js') {
      builder.onResolve({ filter: /^three\/webgpu$/ }, () => ({ path: 'portfolioGraphRenderer', namespace: 'portfolio-graph' }));
    }
    builder.onLoad({ filter: /.*/, namespace: 'portfolio-graph' }, (args) => ({
      contents: `module.exports = globalThis.${args.path};`,
    }));
  },
};

const builds = await Promise.all([
  build({ ...options, entryPoints: [corePath], globalName: 'portfolioGraphCore', outfile: 'hero-graph-core.js' }),
  build({
    ...options,
    stdin: { contents: "export { WebGPURenderer } from 'three/webgpu';", resolveDir: root },
    plugins: [sharedThree],
    globalName: 'portfolioGraphRenderer',
    outfile: 'hero-graph-renderer.js',
  }),
  build({ ...options, entryPoints: ['src/hero-motion.jsx'], plugins: [sharedThree], outfile: 'hero-motion.js' }),
  build({ ...options, entryPoints: ['src/hero-motion-lite.jsx'], outfile: 'hero-motion-lite.js' }),
]);

const files = builds.flatMap((result) => result.outputFiles);
await Promise.all(files.map((file) => writeFile(file.path, file.contents)));
