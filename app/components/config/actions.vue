<template>
	<div v-if="isSvg" :class="{ 'flex flex-col gap-2': flow }">
		<client-only>
			<button v-if="isSupported" class="btn btn-accent btn-soft" :class="{ 'btn-xs': !flow }" @click="copy">
				<Icon name="bx:bxs-copy" />
				{{ $t('actions.copy') }}
			</button>
		</client-only>
		<button class="btn btn-accent btn-soft" :class="{ 'btn-xs': !flow }" @click="save">
			<Icon name="bx:bxs-save" />
			{{ $t('actions.save') }}
		</button>
	</div>
</template>

<script lang="ts" setup>
import { ProvideIsDefault, ProvideIsSvg, ProvideOptimizedSvg, ProvideOriginalSvg } from '@/constants/provide-keys'
import { saveAs } from 'file-saver'

const { flow = false } = defineProps<{ flow?: boolean }>()

const isSvg = inject(ProvideIsSvg)
const isDefault = inject(ProvideIsDefault)
const originalSvg = inject(ProvideOriginalSvg)
const optimizedSvg = inject(ProvideOptimizedSvg)

const { copy: $copy, isSupported } = useClipboard()

const copy = () => {
	if (isDefault?.value) {
		if (!originalSvg || !originalSvg.value) return push.error('The original svg code is missing')
		$copy(originalSvg.value)
	} else {
		if (!optimizedSvg || !optimizedSvg.value) return push.error('The optimized svg code is missing')
		$copy(optimizedSvg.value)
	}
	push.success({ title: isDefault?.value ? 'Original' : 'Optimized', message: 'Svg code successfully copied ' })
}

const save = () => {
	if (!optimizedSvg?.value) return

	const code = isDefault?.value ? originalSvg?.value : optimizedSvg?.value
	if (!code) return push.error({ message: 'The svg code is missing' })

	saveAs(new Blob([code], { type: 'image/svg+xml' }), 'untitled.svg')
}
</script>
