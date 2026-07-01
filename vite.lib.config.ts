import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    dts({
      include: ['src'],
      exclude: ['src/App.tsx', 'src/main.tsx'],
      tsconfigPath: './tsconfig.build.json',
      bundleTypes: true,
    }),
  ],
  build: {
    lib: {
      entry: path.resolve(__dirname, 'src/index.ts'),
      name: 'DiyDesignSystem',
      formats: ['es', 'cjs'],
      fileName: (format) => `index.${format === 'es' ? 'js' : 'cjs'}`,
    },
    rollupOptions: {
      // React, ReactDOM e lucide-react nunca são embutidos — peer deps do consumidor
      external: ['react', 'react-dom', 'react/jsx-runtime', 'lucide-react'],
      output: {
        // Tree-shaking por componente no modo ESM
        preserveModules: false,
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
          'react/jsx-runtime': 'ReactJSXRuntime',
          'lucide-react': 'LucideReact',
        },
      },
    },
    // CSS emitido como dist/style.css (um único arquivo, sem code split)
    cssCodeSplit: false,
    cssMinify: true,
    sourcemap: true,
    // Limpa dist antes de cada build
    emptyOutDir: true,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
});
