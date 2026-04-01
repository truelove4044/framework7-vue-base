import path from 'path'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'

const SRC_DIR = path.resolve(__dirname, './src')
const PUBLIC_DIR = path.resolve(__dirname, './public')
const BUILD_DIR = path.resolve(__dirname, './www')

export default async () => {
  return {
    plugins: [
      vue({
        template: {
          compilerOptions: {
            isCustomElement: (tag) => tag.includes('swiper-')
          }
        }
      }),
      AutoImport({
        dts: '../auto-imports.d.ts',
        imports: [
          'vue',
          {
            'framework7-vue': ['f7', 'f7ready']
          }
        ]
      }),
      Components({
        dirs: ['components'],
        extensions: ['vue'],
        dts: '../components.d.ts'
      })
    ],
    root: SRC_DIR,
    base: '',
    publicDir: PUBLIC_DIR,
    build: {
      outDir: BUILD_DIR,
      assetsInlineLimit: 0,
      emptyOutDir: true,
      rollupOptions: {
        treeshake: false
      }
    },
    resolve: {
      alias: {
        '@': SRC_DIR
      }
    },
    server: {
      host: true,
      proxy: {
        '/api': {
          target: 'https://dev-api.example.com',
          changeOrigin: true,
          secure: true
        }
      }
    }
  }
}
