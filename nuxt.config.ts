import tailwind from '@tailwindcss/vite'

export default defineNuxtConfig({
	compatibilityDate: '2025-07-15',
	devtools: { enabled: true },
	modules: [
		'@nuxt/icon',
		'@vueuse/nuxt',
		'@nuxtjs/color-mode',
		'notivue/nuxt',
		'@nuxtjs/seo',
		'motion-v/nuxt',
		'@nuxtjs/i18n',
	],

	css: ['@/assets/css/tailwind.css', 'notivue/animations.css'],

	icon: { collections: ['bx'], mode: 'svg', customCollections: [{ prefix: 'mill', dir: './app/assets/icons' }] },
	notivue: {
		position: 'top-left',
	},
	colorMode: {
		preference: 'system',
		fallback: 'dark',
		classSuffix: '',
		dataValue: 'theme',
		storageKey: 'theme',
		storage: 'cookie',
	},

	components: {
		dirs: [
			{
				path: '~/components/ui',
				pathPrefix: false,
				global: true,
			},
			'~/components',
		],
	},

	app: {
		head: {
			link: [
				{ rel: 'preconnect', href: 'https://fonts.googleapis.com' },
				{ rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
				{ href: 'https://fonts.googleapis.com/css2?family=Fira+Code&display=swap', rel: 'stylesheet' },
				{ rel: 'icon', type: 'image/png', href: '/pwa/favicon-96x96.png', sizes: '96x96' },
				{ rel: 'icon', type: 'image/svg+xml', href: '/pwa/favicon.svg' },
				{ rel: 'shortcut icon', href: '/pwa/favicon.ico' },
				{ rel: 'apple-touch-icon', sizes: '180x180', href: '/pwa/apple-touch-icon.png' },
				{ rel: 'manifest', href: '/pwa/site.webmanifest' },
			],
			meta: [
				{ name: 'apple-mobile-web-app-title', content: 'OptiSVG' },
				{
					name: 'description',
					content: 'Optimize any SVG in two steps. Free, lossless, and effortless',
				},
			],
		},
	},

	i18n: {
		strategy: 'no_prefix',
		detectBrowserLanguage: {
			useCookie: true,
			cookieKey: 'un_i18n',
			cookieCrossOrigin: true,
		},
		defaultLocale: 'en',
		locales: [
			{ code: 'en', name: 'English', iso: 'en_US', file: 'en_US.ts' },
			{ code: 'ru', name: 'Русский', iso: 'ru_RU', file: 'ru_RU.ts' },
		],
	},

	vite: {
		plugins: [tailwind()],
	},
})
