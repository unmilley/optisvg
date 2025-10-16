<template>
	<footer class="footer items-center sm:footer-horizontal bg-base-100 text-base-content p-4">
		<aside class="grid-flow-col items-center">
			<p>
				Built with ♥︎ by
				<nuxt-link href="https://milley.uno?ref=optisvg.milley.uno" target="_blank" class="link"
					>Alexandr Lyadov</nuxt-link
				>
				(2025) - All right reserved by
				<nuxt-link class="link" href="https://github.com/unmilley/optisvg/blob/main/LICENSE" target="_blank">
					MIT
				</nuxt-link>
			</p>
		</aside>
		<div class="grid-flow-col gap-4 md:place-self-center md:justify-self-end">
			<tooltip tip="Source">
				<nuxt-link class="btn btn-square btn-sm" href="https://github.com/unmilley/optisvg" target="_blank">
					<Icon name="bx:bxl-github" size="1.25rem" />
				</nuxt-link>
			</tooltip>
		</div>
	</footer>
</template>

<script lang="ts" setup></script>
