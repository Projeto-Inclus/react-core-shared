import defineConfig from './src/shared/react-core-shared/.eslint/index.js';

export default defineConfig({
nodeGlobalsFiles: ['vite.config.ts', 'src/shared/theme/tokens/**/*.ts'],
});
