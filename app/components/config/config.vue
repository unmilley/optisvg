<template>
	<div class="flex flex-col justify-between h-full">
		<div class="overflow-y-scroll">
			<fieldset class="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
				<legend class="fieldset-legend">{{ $t('settings.title') }}</legend>

				<label class="label">
					<input type="checkbox" v-model="options.showOriginal" class="toggle" />
					{{ $t('settings.original') }}
				</label>
				<label class="label">
					<input type="checkbox" v-model="options.pretty" class="toggle" />
					{{ $t('settings.prettify') }}
				</label>
				<label v-if="isExpertUser" class="label">
					<input type="checkbox" v-model="options.multipass" class="toggle" />
					{{ $t('settings.multipass') }}
				</label>
				<!--  -->
				<template v-if="isExpertUser">
					<label class="label">{{ $t('settings.numberPrecision') }}</label>
					<div class="w-full max-w-xs">
						<input type="range" min="1" max="8" class="range range-xs" step="1" v-model="options.floatPrecision" />
						<div class="flex justify-between px-1.5 mt-1 text-xs select-none">
							<span v-for="i in 8" class="cursor-pointer" @click="options.floatPrecision = i">{{ i }}</span>
						</div>
					</div>
					<!--  -->
					<!--  -->
					<label class="label">{{ $t('settings.transformPrecision') }}</label>
					<div class="w-full max-w-xs">
						<input type="range" min="0" max="8" class="range range-xs" step="1" v-model="options.transformPrecision" />
						<div class="flex justify-between px-1.5 mt-1 text-xs select-none">
							<span v-for="i in 9" class="cursor-pointer" @click="options.transformPrecision = i - 1">{{ i - 1 }}</span>
						</div>
					</div>
				</template>
				<!--  -->
			</fieldset>
			<fieldset class="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
				<legend class="fieldset-legend">{{ $t('settings.features') }}</legend>

				<template v-if="isExpertUser">
					<template v-for="(_, key) in options.plugins">
						<label class="flex items-center gap-1.5">
							<toggle v-model="options.plugins[key]" />
							{{ description[key] }}

							<Tooltip v-if="floatPrecisionParams.includes(key)" tip="Number precision">
								<span class="text-info/50 hover:text-info transition-colors">[{{ options.floatPrecision }}]</span>
							</Tooltip>

							<Tooltip v-if="transformPrecisionParams.includes(key)" tip="Transform precision">
								<span class="text-info/50 hover:text-info transition-colors">[{{ options.transformPrecision }}]</span>
							</Tooltip>
						</label>
					</template>
				</template>
				<template v-else>
					<button class="btn btn-soft btn-info" @click="expertUserToggle(true)">
						<Icon name="bx:bxs-happy-beaming" />
						{{ $t('settings.expertUser') }}
					</button>
				</template>
			</fieldset>
		</div>
		<div v-if="isExpertUser" class="mt-2">
			<div class="divider my-0"></div>
			<div class="flex items-start justify-end gap-2">
				<button class="btn btn-sm btn-outline" @click="$emit('reset')">
					{{ $t('actions.reset') }}
				</button>
			</div>
		</div>
		<ConfigStatSize :is-default="options.showOriginal" />
	</div>
</template>

<script lang="ts" setup>
import { description, floatPrecisionParams, type Options, transformPrecisionParams } from '~/src/svgo'

const options = defineModel<Options>({ required: true })
defineEmits<{ reset: [] }>()

const isExpertUser = useCookie<boolean>('is-expert-user', {
	default: () => false,
	maxAge: 2147483647,
})
const expertUserToggle = useToggle(isExpertUser)
</script>

<style scoped>
@reference "@/assets/css/tailwind.css";

label.label {
	@apply text-base-content;
}
</style>
