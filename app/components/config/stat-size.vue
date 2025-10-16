<template>
	<div>
		<div class="divider my-0"></div>
		<div class="stats w-full shadow" :class="isMobile ? 'stats-vertical' : 'stats-horizontal'">
			<div class="stat">
				<div class="stat-title">{{ $t('stats.original') }}</div>
				<div class="stat-value text-[1.5rem]">{{ stat.size.original }}</div>
				<div class="stat-desc"> </div>
				<!-- <div :class="isDefault ? 'h-0.5' : 'h-7'" class="w-32"></div> -->
				<!-- <ConfigActions v-if="isDefault" class="stat-actions space-x-1" /> -->
			</div>

			<div class="stat relative">
				<div class="stat-title">{{ $t('stats.optimized') }}</div>
				<client-only>
					<div class="stat-value text-[1.5rem]" :class="stat.color">{{ stat.size.optimized }}</div>
					<div class="stat-desc" :class="stat.color">{{ stat.desc }}</div>
					<template #fallback>
						<div class="stat-value text-[1.5rem]">0</div>
						<div class="stat-desc" :class="stat.color">0 (0%)</div>
					</template>
				</client-only>
				<!-- <ConfigActions class="stat-actions space-x-1" />
				<div v-if="isDefault" class="absolute size-full bg-neutral/40 inset-0 select-none pointer-events-none"></div> -->
			</div>
		</div>
	</div>
</template>

<script lang="ts" setup>
import { ProvideIsDefault, ProvideOptimizedSvg, ProvideOriginalSvg } from '@/constants/provide-keys'
import stringToByteLength from 'string-byte-length'

const isMobile = useMobile()

const { locale } = useI18n()
const localeCode = computed(() => (locale.value === 'ru' ? 'ru-RU' : 'en-US'))

const originalSvg = inject(ProvideOriginalSvg)
const optimizedSvg = inject(ProvideOptimizedSvg)
const isDefault = inject(ProvideIsDefault)

const stat = computed(() => {
	const bytes = {
		original: stringToByteLength(originalSvg?.value ?? ''),
		optimized: stringToByteLength(optimizedSvg?.value ?? ''),
	}
	const size = {
		original: formatBytes(bytes.original, localeCode.value),
		optimized: formatBytes(bytes.optimized, localeCode.value),
	}

	const diff = {
		number: bytes.original - bytes.optimized,
		percent: calculatePercentageDifference(bytes.original, bytes.optimized),
	}

	const ui = {
		icon: diff.number > 0 ? '↗︎' : diff.number < 0 ? '↘︎' : '',
		color: diff.number > 0 ? 'text-success' : diff.number < 0 ? 'text-error' : 'text-base-content',
	}
	let desc = `${formatBytes(Math.abs(diff.number), localeCode.value)} (${diff.percent}%)`
	if (ui.icon) desc = `${ui.icon} ${desc}`

	return { size, diff, color: ui.color, desc }
})

function calculatePercentageDifference(num1: number, num2: number): number {
	if (num1 === 0) return num2 === 0 ? 0 : 100

	const difference = Math.abs(num1 - num2)
	const percentage = (difference / num1) * 100

	return Math.round(percentage * 100) / 100
}
</script>
