<template>
	<div ref="main" class="w-full relative">
		<div
			class="group/file size-full cursor-pointer overflow-hidden p-10"
			:class="[
				'fixed inset-x-0 top-16 bottom-0 z-50',
				'flex justify-center',
				'border-base-content border border-dashed backdrop-blur-md ',
			]"
			v-if="isLocked"
			@click="open()"
			@mouseover="changeActive(true)"
			@mouseleave="changeActive(false)"
		>
			<div class="flex flex-col items-center justify-center">
				<p class="relative z-20 font-sans text-base font-bold">
					{{ $t('draggable.title') }}
				</p>
				<p class="relative z-20 mt-2 font-sans text-base font-normal">
					{{ $t('draggable.description') }}
				</p>

				<div class="relative mx-auto mt-10 w-full max-w-xl space-y-4">
					<motion.div
						class="relative z-40 mx-auto mt-4 flex h-32 w-full max-w-32 items-center justify-center rounded-md bg-base-200 shadow-[0px_10px_50px_rgba(0,0,0,0.1)] group-hover/file:shadow-2xl"
						:initial="{ x: 0, y: 0, opacity: 1 }"
						:transition="{ type: 'spring', stiffness: 300, damping: 20 }"
						:animate="isActive ? { x: 20, y: -20, opacity: 0.9 } : {}"
					>
						<Icon name="bx:upload" size="1.5rem" />
					</motion.div>

					<div
						class="absolute inset-0 z-30 mx-auto mt-4 flex h-32 w-full max-w-32 items-center justify-center rounded-md border border-dashed border-base-content bg-transparent transition-opacity"
						:class="{ 'opacity-100': isActive, 'opacity-0': !isActive }"
					></div>
				</div>
			</div>
		</div>
		<slot />
	</div>
</template>

<script lang="ts" setup>
import { motion } from 'motion-v'

const { isVisible = false } = defineProps<{ isVisible?: boolean }>()
const emit = defineEmits<{ change: [File] }>()

const [isActive, changeActive] = useToggle(false)

const handleFileChange = (files: FileList | File[] | null) => {
	if (!files || !files[0]) return
	emit('change', files[0])
}

const { open, onChange } = useFileDialog({
	accept: 'image/svg+xml',
})

onChange(handleFileChange)

const main = useTemplateRef('main')
const { isOverDropZone } = useDropZone(main, handleFileChange)

const isLocked = useScrollLock(window)

watchImmediate([isActive, () => isVisible, isOverDropZone], ([isActive, isVisible, isOverDropZone]) => {
	isLocked.value = isVisible ? isVisible : isActive || isOverDropZone
})

defineExpose({ open })
</script>

<style scoped>
.group-hover\/file\:shadow-2xl:hover {
	box-shadow: 0px 10px 20px rgba(0, 0, 0, 0.25);
}

.transition-opacity {
	transition: opacity 0.3s ease;
}
</style>
