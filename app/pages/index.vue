<template>
	<div class="h-[calc(100dvh-4rem)]">
		<AppDraggableFile ref="draggable-el" class="h-[inherit]" @change="getContentFromFile">
			<Splitpanes :horizontal="isMobile" v-model="sizes[0]" @resize="changeSize($event, 0)">
				<Pane minSize="10" :size="sizes[0]">
					<Splitpanes horizontal @resize="changeSize($event, 1)">
						<Pane minSize="10" :size="sizes[1]">
							<ClientOnly>
								<Flow ref="flow" :svg="options.showOriginal ? originalSvg : optimizedSvg" />
							</ClientOnly>
						</Pane>
						<Pane v-if="!isMobile" minSize="6" :size="100 - sizes[1]">
							<Markup
								v-show="options.showOriginal"
								v-model="originalSvg"
								@open-svg="draggableComponent?.open()"
								@change="originalSvg = $event"
							/>
							<Markup
								v-show="!options.showOriginal"
								v-model="optimizedSvg"
								@open-svg="draggableComponent?.open()"
								@change="originalSvg = $event"
							/>
						</Pane>
					</Splitpanes>
				</Pane>
				<Pane minSize="25" :size="100 - sizes[0]">
					<Config v-model="options" @reset="resetOptions" />
				</Pane>
			</Splitpanes>
		</AppDraggableFile>
	</div>
</template>

<script setup lang="ts">
import { Pane, type ResizeEvent, Splitpanes } from 'splitpanes'

import checkSvg from 'is-svg'

import { ProvideIsDefault, ProvideIsSvg, ProvideOptimizedSvg, ProvideOriginalSvg } from '@/constants/provide-keys'
import { DEFAULT_CONFIG, DEFAULT_SVG, generateOptimizedSvg, type Options } from '@/src/svgo'

defineOgImageComponent('optisvg', { title: 'OptiSVG', logo: `/pwa/favicon.svg` })

const draggableComponent = useTemplateRef('draggable-el')
const flowEl = useTemplateRef('flow')
const { centerNode } = useFlowCenter()

const originalSvg = ref(DEFAULT_SVG)

const sizes = useLocalStorage<[number, number]>('split-sizes', [74, 70], { mergeDefaults: true })
const isMobile = useMobile()

const syncOriginalSvg = ref('')

syncRef(originalSvg, syncOriginalSvg, { direction: 'ltr' })

const options = useLocalStorage<Options>('config', () => ({ ...DEFAULT_CONFIG }), { mergeDefaults: true })

const getContentFromFile = async (file: File) => {
	const title = file.name

	const content = await file.text()
	if (!checkSvg(content)) {
		return push.error({ title, message: 'Not found svg content' })
	}
	originalSvg.value = content

	push.info({ title, message: 'File is uploaded' })
	setTimeout(() => centerNode(), 0)
}

const resetOptions = () => {
	options.value = { ...DEFAULT_CONFIG }
	push.info({ title: 'Settings', message: 'Settings was reset to default optimize config' })
}

const isSvg = computed(() => checkSvg(syncOriginalSvg.value))

const optimizedSvg = computed<string>({
	get: () => {
		if (!isSvg.value) return ''
		return generateOptimizedSvg(syncOriginalSvg.value, options.value, options.value.plugins)
	},
	set: (val) => (syncOriginalSvg.value = val),
})

provide(ProvideOriginalSvg, originalSvg)
provide(ProvideOptimizedSvg, optimizedSvg)
provide(
	ProvideIsDefault,
	computed(() => options.value.showOriginal),
)
provide(ProvideIsSvg, isSvg)

const changeSize = ({ prevPane }: ResizeEvent, id: 0 | 1) => {
	sizes.value[id] = prevPane.size
}

watch(originalSvg, (val) => {
	flowEl.value?.resetViewport()
})
</script>

<style>
@reference "@/assets/css/tailwind.css";

.splitpanes__pane {
	/* box-shadow: 0 0 5px rgba(0, 0, 0, 0.2) inset; */
	@apply flex  justify-center items-center;
	box-shadow: 0 0 5px color-mix(in oklab, var(--color-base-content) /* var(--color-base-content) */ 40%, transparent);
}

.splitpanes--vertical > .splitpanes__splitter,
.splitpanes--horizontal > .splitpanes__splitter {
	@apply relative;
	cursor: resize;
	&::after {
		@apply absolute z-40 pointer-events-none bg-base-100/50;
		cursor: resize;
		background-color: color-mix(in srgb, var(--color-base-content) 50%, transparent);
		border: 2px solid var(--color-base-100);
		content: '';
		outline: 1px solid color-mix(in srgb, var(--color-base-content) 5%, #0000);
		outline-offset: -3px;
		-webkit-backdrop-filter: blur(8px);
		backdrop-filter: blur(8px);
		border-radius: 3.40282e38px;
		position: absolute;
		box-shadow: 0 1px 2px #0000001a;
	}
}

.splitpanes--vertical > .splitpanes__splitter {
	min-width: 2px;
	background: var(--color-base-100);
	&::after {
		width: 1.2rem;
		height: 1.8rem;
		top: 50%;
		right: 1px;
		translate: 50% -50%;
	}
}

.splitpanes--horizontal > .splitpanes__splitter {
	min-height: 2px;
	background: var(--color-base-100);
	&::after {
		width: 1.8rem;
		height: 1.2rem;
		top: 1px;
		left: 50%;
		translate: -50% -50%;
	}
}
</style>
