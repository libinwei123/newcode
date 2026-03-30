// vite.config.js
import { fileURLToPath, URL } from "node:url";
import VueSetupExtend from "file:///D:/github/jobfont/font/font/node_modules/vite-plugin-vue-setup-extend/dist/index.mjs";
import Components from "file:///D:/github/jobfont/font/font/node_modules/unplugin-vue-components/dist/vite.js";
import { defineConfig, loadEnv } from "file:///D:/github/jobfont/font/font/node_modules/vite/dist/node/index.js";
import vue from "file:///D:/github/jobfont/font/font/node_modules/@vitejs/plugin-vue/dist/index.mjs";
import vueDevTools from "file:///D:/github/jobfont/font/font/node_modules/vite-plugin-vue-devtools/dist/vite.mjs";
import { createHtmlPlugin } from "file:///D:/github/jobfont/font/font/node_modules/vite-plugin-html/dist/index.mjs";
import AutoImport from "file:///D:/github/jobfont/font/font/node_modules/unplugin-auto-import/dist/vite.js";
import { ElementPlusResolver } from "file:///D:/github/jobfont/font/font/node_modules/unplugin-vue-components/dist/resolvers.js";
import Icons from "file:///D:/github/jobfont/font/font/node_modules/unplugin-icons/dist/vite.js";
var __vite_injected_original_import_meta_url = "file:///D:/github/jobfont/font/font/vite.config.js";
var getViteEnv = (mode, target) => {
  return loadEnv(mode, process.cwd())[target];
};
var vite_config_default = ({ mode }) => {
  return defineConfig({
    plugins: [
      vue(),
      vueDevTools(),
      VueSetupExtend(),
      createHtmlPlugin({
        inject: {
          data: {
            title: getViteEnv(mode, "VITE_APP_TITLE")
          }
        }
      })
    ],
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", __vite_injected_original_import_meta_url))
      }
    },
    server: {
      host: "0.0.0.0",
      port: 5173
    }
  });
};
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcuanMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJEOlxcXFxnaXRodWJcXFxcam9iZm9udFxcXFxmb250XFxcXGZvbnRcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIkQ6XFxcXGdpdGh1YlxcXFxqb2Jmb250XFxcXGZvbnRcXFxcZm9udFxcXFx2aXRlLmNvbmZpZy5qc1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vRDovZ2l0aHViL2pvYmZvbnQvZm9udC9mb250L3ZpdGUuY29uZmlnLmpzXCI7aW1wb3J0IHtmaWxlVVJMVG9QYXRoLCBVUkx9IGZyb20gJ25vZGU6dXJsJ1xyXG5pbXBvcnQgVnVlU2V0dXBFeHRlbmQgZnJvbSAndml0ZS1wbHVnaW4tdnVlLXNldHVwLWV4dGVuZCdcclxuaW1wb3J0IENvbXBvbmVudHMgZnJvbSAndW5wbHVnaW4tdnVlLWNvbXBvbmVudHMvdml0ZSdcclxuXHJcbmltcG9ydCB7ZGVmaW5lQ29uZmlnLCBsb2FkRW52fSBmcm9tICd2aXRlJ1xyXG5pbXBvcnQgdnVlIGZyb20gJ0B2aXRlanMvcGx1Z2luLXZ1ZSdcclxuaW1wb3J0IHZ1ZURldlRvb2xzIGZyb20gJ3ZpdGUtcGx1Z2luLXZ1ZS1kZXZ0b29scydcclxuaW1wb3J0IHtjcmVhdGVIdG1sUGx1Z2lufSBmcm9tIFwidml0ZS1wbHVnaW4taHRtbFwiO1xyXG5pbXBvcnQgQXV0b0ltcG9ydCBmcm9tICd1bnBsdWdpbi1hdXRvLWltcG9ydC92aXRlJ1xyXG5pbXBvcnQge0VsZW1lbnRQbHVzUmVzb2x2ZXJ9IGZyb20gJ3VucGx1Z2luLXZ1ZS1jb21wb25lbnRzL3Jlc29sdmVycydcclxuXHJcbmltcG9ydCBJY29ucyBmcm9tICd1bnBsdWdpbi1pY29ucy92aXRlJ1xyXG5cclxuY29uc3QgZ2V0Vml0ZUVudiA9IChtb2RlLCB0YXJnZXQpID0+IHtcclxuICAgIHJldHVybiBsb2FkRW52KG1vZGUsIHByb2Nlc3MuY3dkKCkpW3RhcmdldF07XHJcbn07XHJcbmV4cG9ydCBkZWZhdWx0ICh7bW9kZX0pID0+IHtcclxuICAgIHJldHVybiBkZWZpbmVDb25maWcoe1xyXG4gICAgICAgIHBsdWdpbnM6IFtcclxuICAgICAgICAgICAgdnVlKCksXHJcbiAgICAgICAgICAgIHZ1ZURldlRvb2xzKCksXHJcbiAgICAgICAgICAgIFZ1ZVNldHVwRXh0ZW5kKCksXHJcbiAgICAgICAgICAgIGNyZWF0ZUh0bWxQbHVnaW4oe1xyXG4gICAgICAgICAgICAgICAgaW5qZWN0OiB7XHJcbiAgICAgICAgICAgICAgICAgICAgZGF0YToge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICB0aXRsZTogZ2V0Vml0ZUVudihtb2RlLCBcIlZJVEVfQVBQX1RJVExFXCIpLFxyXG4gICAgICAgICAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICB9KSxcclxuICAgICAgICBdLFxyXG4gICAgICAgIHJlc29sdmU6IHtcclxuICAgICAgICAgICAgYWxpYXM6IHtcclxuICAgICAgICAgICAgICAgICdAJzogZmlsZVVSTFRvUGF0aChuZXcgVVJMKCcuL3NyYycsIGltcG9ydC5tZXRhLnVybCkpXHJcbiAgICAgICAgICAgIH0sXHJcblxyXG4gICAgICAgIH0sXHJcbiAgICAgICAgc2VydmVyOiB7XHJcbiAgICAgICAgICAgIGhvc3Q6ICcwLjAuMC4wJyxcclxuICAgICAgICAgICAgcG9ydDogNTE3MyxcclxuICAgICAgICB9XHJcbiAgICB9KVxyXG59XHJcbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBNlEsU0FBUSxlQUFlLFdBQVU7QUFDOVMsT0FBTyxvQkFBb0I7QUFDM0IsT0FBTyxnQkFBZ0I7QUFFdkIsU0FBUSxjQUFjLGVBQWM7QUFDcEMsT0FBTyxTQUFTO0FBQ2hCLE9BQU8saUJBQWlCO0FBQ3hCLFNBQVEsd0JBQXVCO0FBQy9CLE9BQU8sZ0JBQWdCO0FBQ3ZCLFNBQVEsMkJBQTBCO0FBRWxDLE9BQU8sV0FBVztBQVhxSixJQUFNLDJDQUEyQztBQWF4TixJQUFNLGFBQWEsQ0FBQyxNQUFNLFdBQVc7QUFDakMsU0FBTyxRQUFRLE1BQU0sUUFBUSxJQUFJLENBQUMsRUFBRSxNQUFNO0FBQzlDO0FBQ0EsSUFBTyxzQkFBUSxDQUFDLEVBQUMsS0FBSSxNQUFNO0FBQ3ZCLFNBQU8sYUFBYTtBQUFBLElBQ2hCLFNBQVM7QUFBQSxNQUNMLElBQUk7QUFBQSxNQUNKLFlBQVk7QUFBQSxNQUNaLGVBQWU7QUFBQSxNQUNmLGlCQUFpQjtBQUFBLFFBQ2IsUUFBUTtBQUFBLFVBQ0osTUFBTTtBQUFBLFlBQ0YsT0FBTyxXQUFXLE1BQU0sZ0JBQWdCO0FBQUEsVUFDNUM7QUFBQSxRQUNKO0FBQUEsTUFDSixDQUFDO0FBQUEsSUFDTDtBQUFBLElBQ0EsU0FBUztBQUFBLE1BQ0wsT0FBTztBQUFBLFFBQ0gsS0FBSyxjQUFjLElBQUksSUFBSSxTQUFTLHdDQUFlLENBQUM7QUFBQSxNQUN4RDtBQUFBLElBRUo7QUFBQSxJQUNBLFFBQVE7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLE1BQU07QUFBQSxJQUNWO0FBQUEsRUFDSixDQUFDO0FBQ0w7IiwKICAibmFtZXMiOiBbXQp9Cg==
