<template>
	<details class="dropdown" v-bind="$attrs" ref="details" @click="$emit('click', $event)">
		<slot />
	</details>
</template>

<script lang="ts" setup>
defineEmits<{ click: [MouseEvent] }>()
const details = useTemplateRef('details')
onClickOutside(details, () => (details.value!.open = false))

defineExpose({
	close: () => (details.value!.open = false),
})
</script>
