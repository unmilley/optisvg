<template>
	<label class="toggle text-base-content" :class="sizeClass">
		<input type="checkbox" v-model="data" />
		<template v-if="!withoutIcons">
			<Icon :name="disabledIcon" size="calc(var(--size) - 50%)" aria-label="disabled" />
			<Icon :name="enableIcon" size="calc(var(--size) - 50%)" aria-label="enabled" />
		</template>
	</label>
</template>

<script lang="ts" setup>
const data = defineModel<boolean>({ required: true })

type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
const {
	enableIcon = 'bx:check',
	disabledIcon = 'bx:x',
	size = 'md',
	withoutIcons = false,
} = defineProps<{
	enableIcon?: string
	disabledIcon?: string
	size?: Size
	withoutIcons?: boolean
}>()

const sizes: Record<Size, string> = {
	xs: 'toggle-xs',
	sm: 'toggle-sm',
	md: 'toggle-md',
	lg: 'toggle-lg',
	xl: 'toggle-xl',
}

const sizeClass = computed(() => sizes[size])
</script>
