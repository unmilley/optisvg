<template>
	<div class="navbar bg-base-200 shadow-sm">
		<div class="flex-1">
			<nuxt-link to="/" class="btn btn-ghost text-xl">
				<img src="/pwa/favicon.svg" class="size-6" />
				Optisvg
			</nuxt-link>
		</div>
		<div class="flex-none">
			<label class="btn btn-square btn-sm swap swap-rotate">
				<input type="checkbox" v-model="isDark" />

				<Icon name="bx:bxs-sun" size="1.25rem" class="swap-off" />
				<Icon name="bx:bxs-moon" size="1.25rem" class="swap-on" />
			</label>
		</div>
		<div class="flex-none">
			<!-- <Icon name="mill:language" size="1.25rem" /> -->
			<!-- <div role="tablist" class="tabs tabs-box bg-transparent absolute left-4 transition-[opacity,transform,translate]">
				<a
					v-for="locale in locales"
					:key="locale.code"
					role="tab"
					class="tab"
					:class="{ 'tab-active': localeNow === locale.code }"
					@click.prevent.stop="changeLang(locale.code)"
				>
					<span class="uppercase font-bold">
						{{ locale.code }}
					</span>
				</a>
			</div> -->
			<label class="btn btn-square btn-sm swap swap-rotate">
				<input type="checkbox" v-model="isEnglish" />
				<div class="swap-on">EN</div>
				<div class="swap-off">RU</div>
			</label>
		</div>
	</div>
</template>

<script setup lang="ts">
const isDark = useDark()

const { locales, setLocale, locale: localeNow } = useI18n()

const isEnglish = computed({
	get: () => localeNow.value === 'en',
	set: (val) => setLocale(val ? 'en' : 'ru'),
})
</script>
