<template>
	<VueFlow v-model:nodes="nodes" fit-view-on-init :min-zoom="0.05" :max-zoom="4" :default-viewport="{ zoom: 0.25 }">
		<Background variant="dots" color="var(--color-base-content)" />
		<template #node-svg="props">
			<svg-preview data-theme="light" :svg="props.data.svg" />
		</template>
		<FlowActions />
		<FlowCenterButton />
	</VueFlow>
</template>

<script lang="ts" setup>
import { Background } from '@vue-flow/background'
import { useVueFlow, VueFlow, type Node } from '@vue-flow/core'

const props = defineProps<{ svg: string }>()

const { fitView, viewport, zoomTo, getNodes } = useVueFlow('main-svg')

const node = ref<Node<{ svg: string }>>({
	id: 'main-svg',
	type: 'svg',
	data: { svg: '' },
	position: { x: 1, y: 1 },
})

const nodes = computed<Node<{ svg: string }>[]>({
	get: () => [node.value],
	set: (value) => value[0] && (node.value = value[0]),
})

watchImmediate(
	() => props.svg,
	(val) => (node.value.data!.svg = val),
)

const { centerNode } = useFlowCenter()

whenever(() => getNodes.value.length, centerNode)

onMounted(() => {
	centerNode()
})

const resetViewport = (zoomLevel: number = 0.25) => {
	zoomTo(zoomLevel)
	fitView()

	const x = Math.abs(viewport.value.x) / Math.abs(node.value.position.x)
	const y = Math.abs(viewport.value.y) / Math.abs(node.value.position.y)

	node.value.position = { x, y }
}

defineExpose({ resetViewport })
</script>
