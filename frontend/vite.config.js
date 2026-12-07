import {fileURLToPath, URL} from 'node:url'

import {defineConfig, loadEnv} from 'vite'
import vue from '@vitejs/plugin-vue'
import svgLoader from 'vite-svg-loader'
import {createHtmlPlugin} from 'vite-plugin-html'

import {publishedSlugs} from './src/data/slugs.js'

const env = loadEnv('', process.cwd());

const SITE_ORIGIN = 'https://milovanderpas.nl';
// Every indexable URL, exactly as it should appear in search (no /home: it 301s to /).
const sitemapRoutes = [
    '/', '/projects', '/experience', '/about_me', '/contact',
    ...publishedSlugs.map(slug => `/project/${slug}`),
];

// Emits sitemap.xml + robots.txt. Hand-rolled instead of vite-plugin-sitemap, which
// treated the ".0" in "player0.0" as a file extension and listed /project/player0 (a 404).
// No <lastmod>: a build timestamp on every URL is wrong, and Google ignores it.
function sitemap(origin, routes) {
    const xml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...routes.map(route => `  <url><loc>${origin}${encodeURI(route)}</loc></url>`),
        '</urlset>',
        '',
    ].join('\n');
    const robots = `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`;
    return {
        name: 'sitemap',
        apply: 'build',
        generateBundle() {
            this.emitFile({type: 'asset', fileName: 'sitemap.xml', source: xml});
            this.emitFile({type: 'asset', fileName: 'robots.txt', source: robots});
        },
    };
}

// https://vitejs.dev/config/
export default defineConfig({
    server: {
        port: 8080,
    },
    css: {
        preprocessorOptions: {
            scss: {
                additionalData: `
               @import "@/assets/scss/_mixins.scss";
               @import "@/assets/scss/_variables.scss";
            `
            }
        }
    },
    plugins: [
        vue(),
        svgLoader(),
        createHtmlPlugin({
            minify: true,
            inject: {
                data: {
                    name: env.VITE_APP_NAME,
                }
            }
        }),
        sitemap(SITE_ORIGIN, sitemapRoutes),
    ],
    resolve: {
        alias: {
            '~bootstrap': fileURLToPath(new URL('./node_modules/bootstrap', import.meta.url)),
            '@': fileURLToPath(new URL('./src', import.meta.url)),
            '@fonts': fileURLToPath(new URL('./src/assets/fonts', import.meta.url))
        }
    },
    define: {
        __VUE_I18N_FULL_INSTALL__: true,
        // Legacy API is required for the Options-API $t()/$i18n usage across the app.
        __VUE_I18N_LEGACY_API__: true,
    },
})
