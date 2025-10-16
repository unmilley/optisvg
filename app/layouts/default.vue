<template>
	<div class="flex flex-col w-full h-dvh">
		<AppNavbar />
		<main class="h-[calc(100dvh-4rem)] w-full">
			<slot />
		</main>
		<AppFooter />
	</div>
</template>

<script lang="ts" setup></script>
