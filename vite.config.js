import {fileURLToPath, URL} from 'node:url'
import VueSetupExtend from 'vite-plugin-vue-setup-extend'
import Components from 'unplugin-vue-components/vite'

import {defineConfig, loadEnv} from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import {createHtmlPlugin} from "vite-plugin-html";
import AutoImport from 'unplugin-auto-import/vite'
import {ElementPlusResolver} from 'unplugin-vue-components/resolvers'

import Icons from 'unplugin-icons/vite'

const getViteEnv = (mode, target) => {
    return loadEnv(mode, process.cwd())[target];
};
export default ({mode}) => {
    return defineConfig({
        plugins: [
            vue(),
            vueDevTools(),
            VueSetupExtend(),
            createHtmlPlugin({
                inject: {
                    data: {
                        title: getViteEnv(mode, "VITE_APP_TITLE"),
                    },
                },
            }),
        ],
        resolve: {
            alias: {
                '@': fileURLToPath(new URL('./src', import.meta.url))
            },

        },
        server: {
            host: '0.0.0.0',
            port: 5173,
        }
    })
}
