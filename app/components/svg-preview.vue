<template>
	<iframe
		class="pointer-events-none size-full !bg-transparent"
		sandbox="allow-scripts"
		scrolling="no"
		title="Loaded SVG file"
		:src="svg.uri"
		:style="svg.style"
	/>
</template>

<script setup lang="ts">
import isSvg from 'is-svg'

const loadingSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"><circle cx="12" cy="12" r="0" fill="currentColor"><animate attributeName="r" calcMode="spline" dur="1.2s" keySplines=".52,.6,.25,.99" repeatCount="indefinite" values="0;11"/><animate attributeName="opacity" calcMode="spline" dur="1.2s" keySplines=".52,.6,.25,.99" repeatCount="indefinite" values="1;0"/></circle></svg>`
const props = defineProps<{ svg: string }>()

const svg = computed(() => {
	const svg = isSvg(props.svg) ? props.svg : loadingSvg
	const uri = svgToDataUri(svg)
	const size = getSize(svg)
	const style = { width: `${size.width}px`, height: `${size.height}px` }

	return { uri, style }
})
</script>

<style scoped></style>
