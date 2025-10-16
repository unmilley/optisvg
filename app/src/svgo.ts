import { optimize, type Config, type PluginConfig } from 'svgo/browser'

const options = [
	{
		id: 'removeDoctype',
		title: 'Remove doctype',
		enabledByDefault: true,
	},
	{
		id: 'removeXMLProcInst',
		title: 'Remove XML instructions',
		enabledByDefault: true,
	},
	{
		id: 'removeComments',
		title: 'Remove comments',
		enabledByDefault: true,
	},
	{
		id: 'removeMetadata',
		title: 'Remove <metadata>',
		enabledByDefault: true,
	},
	{
		id: 'removeXMLNS',
		title: 'Remove xmlns',
		enabledByDefault: false,
	},
	{
		id: 'removeEditorsNSData',
		title: 'Remove editor data',
		enabledByDefault: true,
	},
	{
		id: 'cleanupAttrs',
		title: 'Clean up attribute whitespace',
		enabledByDefault: true,
	},
	{
		id: 'mergeStyles',
		title: 'Merge styles',
		enabledByDefault: true,
	},
	{
		id: 'inlineStyles',
		title: 'Inline styles',
		enabledByDefault: true,
	},
	{
		id: 'minifyStyles',
		title: 'Minify styles',
		enabledByDefault: true,
	},
	{
		id: 'convertStyleToAttrs',
		title: 'Style to attributes',
		enabledByDefault: false,
	},
	{
		id: 'cleanupIds',
		title: 'Clean up IDs',
		enabledByDefault: true,
	},
	{
		id: 'removeRasterImages',
		title: 'Remove raster images',
		enabledByDefault: false,
	},
	{
		id: 'removeUselessDefs',
		title: 'Remove unused defs',
		enabledByDefault: true,
	},
	{
		id: 'cleanupNumericValues',
		title: 'Round/rewrite numbers',
		enabledByDefault: true,
	},
	{
		id: 'cleanupListOfValues',
		title: 'Round/rewrite number lists',
		enabledByDefault: false,
	},
	{
		id: 'convertColors',
		title: 'Minify colours',
		enabledByDefault: true,
	},
	{
		id: 'removeUnknownsAndDefaults',
		title: 'Remove unknowns & defaults',
		enabledByDefault: true,
	},
	{
		id: 'removeNonInheritableGroupAttrs',
		title: 'Remove unneeded group attrs',
		enabledByDefault: true,
	},
	{
		id: 'removeUselessStrokeAndFill',
		title: 'Remove useless stroke & fill',
		enabledByDefault: true,
	},
	{
		id: 'removeViewBox',
		title: 'Remove viewBox',
		enabledByDefault: true,
	},
	{
		id: 'cleanupEnableBackground',
		title: 'Remove/tidy enable-background',
		enabledByDefault: true,
	},
	{
		id: 'removeHiddenElems',
		title: 'Remove hidden elements',
		enabledByDefault: true,
	},
	{
		id: 'removeEmptyText',
		title: 'Remove empty text',
		enabledByDefault: true,
	},
	{
		id: 'convertShapeToPath',
		title: 'Shapes to (smaller) paths',
		enabledByDefault: true,
	},
	{
		id: 'moveElemsAttrsToGroup',
		title: 'Move attrs to parent group',
		enabledByDefault: true,
	},
	{
		id: 'moveGroupAttrsToElems',
		title: 'Move group attrs to elements',
		enabledByDefault: true,
	},
	{
		id: 'collapseGroups',
		title: 'Collapse useless groups',
		enabledByDefault: true,
	},
	{
		id: 'convertPathData',
		title: 'Round/rewrite paths',
		enabledByDefault: true,
	},
	{
		id: 'convertEllipseToCircle',
		title: 'Convert non-eccentric <ellipse> to <circle>',
		enabledByDefault: true,
	},
	{
		id: 'convertTransform',
		title: 'Round/rewrite transforms',
		enabledByDefault: true,
	},
	{
		id: 'removeEmptyAttrs',
		title: 'Remove empty attrs',
		enabledByDefault: true,
	},
	{
		id: 'removeEmptyContainers',
		title: 'Remove empty containers',
		enabledByDefault: true,
	},
	{
		id: 'mergePaths',
		title: 'Merge paths',
		enabledByDefault: true,
	},
	{
		id: 'removeUnusedNS',
		title: 'Remove unused titlespaces',
		enabledByDefault: true,
	},
	{
		id: 'reusePaths',
		title: 'Replace duplicate elements with links',
		enabledByDefault: false,
	},
	{
		id: 'sortAttrs',
		title: 'Sort attrs',
		enabledByDefault: true,
	},
	{
		id: 'sortDefsChildren',
		title: 'Sort children of <defs>',
		enabledByDefault: true,
	},
	{
		id: 'removeTitle',
		title: 'Remove <title>',
		enabledByDefault: true,
	},
	{
		id: 'removeDesc',
		title: 'Remove <desc>',
		enabledByDefault: true,
	},
	{
		id: 'removeDimensions',
		title: 'Prefer viewBox to width/height',
		enabledByDefault: false,
	},
	{
		id: 'removeStyleElement',
		title: 'Remove style elements',
		enabledByDefault: false,
	},
	{
		id: 'removeScripts',
		title: 'Remove script elements',
		enabledByDefault: false,
	},
	{
		id: 'removeOffCanvasPaths',
		title: 'Remove out-of-bounds paths',
		enabledByDefault: false,
	},
] as const

type PluginTitle = (typeof options)[number]['id']

export interface Options extends Omit<Config, 'plugins'> {
	showOriginal: boolean
	pretty: boolean
	transformPrecision: number
	plugins: Plugins
}

export const description = options.reduce((prev, cur) => {
	prev[cur.id] = cur.title
	return prev
}, {} as Record<PluginTitle, string>)

export type Plugins = Record<PluginTitle, boolean>

export const transformPrecisionParams: PluginTitle[] = ['convertPathData', 'convertTransform']
export const floatPrecisionParams: PluginTitle[] = [
	'cleanupListOfValues',
	'cleanupNumericValues',
	'convertPathData',
	'convertShapeToPath',
	'convertTransform',
	'mergePaths',
]

export const DEFAULT_CONFIG: Options = {
	showOriginal: false,
	pretty: false,
	floatPrecision: 3,
	transformPrecision: 5,
	plugins: options.reduce((prev, cur) => {
		prev[cur.id] = cur.enabledByDefault
		return prev
	}, {} as Plugins),
}

export const DEFAULT_SVG = `<svg width="200" height="200" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" x="50" y="50" fill="red" />
</svg>`

export const generateOptimizedSvg = (svgInput: string, options: Options, _plugins: Plugins) => {
	const plugins: PluginConfig[] = []
	for (const [name, isEnabled] of Object.entries(_plugins) as [keyof Plugins, Plugins[keyof Plugins]][]) {
		if (!isEnabled) continue

		const plugin = {
			name,
			params: {} as Record<'floatPrecision' | 'transformPrecision', number>,
		}

		if (transformPrecisionParams.includes(name)) {
			plugin.params.transformPrecision = options.transformPrecision
		}
		if (floatPrecisionParams.includes(name)) {
			plugin.params.floatPrecision = options.floatPrecision === 0 ? 1 : options.floatPrecision ?? 1
			// plugin.name === 'cleanupNumericValues' && options.floatPrecision === 0 ? 1 : options.floatPrecision ?? 1
		}

		// @ts-ignore
		plugins.push(plugin)
	}

	const { data } = optimize(svgInput, {
		multipass: options.multipass,
		plugins: plugins,
		js2svg: {
			indent: 2,
			pretty: options.pretty,
		},
	})

	return data
}
