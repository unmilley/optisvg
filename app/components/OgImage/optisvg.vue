<script setup lang="ts">
withDefaults(
	defineProps<{
		title?: string
		logo?: string
		description?: string
	}>(),
	{
		title: 'title',
		description: 'description',
	},
)
</script>

<template>
	<div class="bg-base-100 text-base-content h-full w-full flex items-start justify-start">
		<div class="flex items-start justify-start h-full">
			<div class="flex flex-col justify-between w-full h-full p-20">
				<div class="">
					<h1 class="text-[60px] font-bold text-left" style="display: block; line-clamp: 2; text-overflow: ellipsis">
						{{ title }}
					</h1>
					<p class="text-4xl font-bold text-left" style="display: block; line-clamp: 4; text-overflow: ellipsis">
						{{ description }}
					</p>
				</div>
				<img v-if="logo" :src="logo" height="50" />
			</div>
		</div>
	</div>
</template>
