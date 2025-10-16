<template>
	<div class="w-full flex items-center justify-between px-1">
		<div class="my-1 pr-2 space-x-1">
			<button class="btn hover:btn-primary btn-soft btn-sm" @click="emits('openSvg')">
				<Icon name="bx:bxs-folder-open" />
				{{ $t('actions.openSvg') }}
			</button>
		</div>
		<div class="my-1 pr-2 space-x-1">
			<label class="badge badge-soft gap-1.5 px-3 h-8">
				<toggle v-model="settings.isEditable" size="sm" />
				{{ $t('actions.editable') }}
			</label>
		</div>
	</div>
</template>

<script lang="ts" setup>
import { StateMarkupSettings } from '~/constants/state-keys'
import type { MarkupSettings } from '~/types'

const emits = defineEmits<{ openSvg: [] }>()

const settings = useState<MarkupSettings>(StateMarkupSettings, () => {
	return useLocalStorage(
		'markup-settings',
		{
			isEditable: false,
			isBgDarkened: false,
		},
		{ mergeDefaults: true },
	)
})
</script>
