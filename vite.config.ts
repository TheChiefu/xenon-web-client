import { fileURLToPath, URL } from 'node:url'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig, type Plugin, type PluginOption, type UserConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {

  const plugins: PluginOption[] = [svelte()]

  // Default build, served by a web server
  const config: UserConfig = {
    base: './',
    plugins: plugins,
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
        '@assets': fileURLToPath(new URL('./assets', import.meta.url)),
      },
    },
  }

  // Standalone build, opened from disk without a web server
  if (mode === 'standalone') {
    plugins.push(classicScript())
    config.build = {
      outDir: 'dist-standalone',
      rollupOptions: {
        output: {
          // Browsers block ES modules from `file://`
          format: 'iife',
        },
      },
    }
  }

  return config
})

// Makes the script and stylesheet tags in `index.html` loadable from `file://`
function classicScript(): Plugin {
  return {
    name: 'classic-script',
    transformIndexHtml: {
      // After Vite inserts its tags
      order: 'post',
      handler(html) {
        html = html.replaceAll(' type="module"', ' defer')
        html = html.replaceAll(' crossorigin', '')
        return html
      },
    },
  }
}
