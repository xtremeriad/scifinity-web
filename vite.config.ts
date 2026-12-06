import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin, type ResolvedConfig } from 'vite';

const EXCLUDED_PUBLIC_ASSETS = new Set<string>([
  'assets/founder-signature.png',
  'assets/founder-signature-transparent-candidate.png',
  'assets/founder.jpg',
  'assets/founder.png',
  'assets/scifinity-logo.png'
]);

/**
 * Build-only plugin that copies public/ into outDir while excluding
 * explicitly authorized superseded assets, without deleting or modifying
 * any source files in public/.
 */
function filteredPublicCopyPlugin(): Plugin {
  let resolvedConfig: ResolvedConfig;

  return {
    name: 'scifinity-filtered-public-copy',
    apply: 'build',
    configResolved(config) {
      resolvedConfig = config;
    },
    writeBundle() {
      const publicRoot = path.resolve(resolvedConfig.root, 'public');
      const outDir = path.resolve(resolvedConfig.root, resolvedConfig.build.outDir);

      if (!fs.existsSync(publicRoot)) {
        throw new Error(`[scifinity-filtered-public-copy] Public directory not found: ${publicRoot}`);
      }

      try {
        fs.cpSync(publicRoot, outDir, {
          recursive: true,
          force: true,
          filter(srcPath) {
            const rel = path.relative(publicRoot, srcPath).replace(/\\/g, '/');
            if (!rel) return true;
            return !EXCLUDED_PUBLIC_ASSETS.has(rel);
          }
        });
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        throw new Error(`[scifinity-filtered-public-copy] Failed to copy public assets: ${message}`);
      }
    }
  };
}

export default defineConfig(({ command }) => ({
  root: './',
  publicDir: command === 'build' ? false : 'public',
  plugins: [filteredPublicCopyPlugin()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    emptyOutDir: true
  },
  server: {
    port: 3000,
    open: false,
    watch: {
      usePolling: true,
      interval: 1000
    }
  }
}));
