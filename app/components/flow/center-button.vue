<template>
	<Panel :position="'bottom-left'">
		<button class="btn btn-accent btn-soft btn-sm" @click="centerNode">
			<Icon name="material-symbols:recenter" />
			{{ $t('actions.center') }}
		</button>
	</Panel>
</template>

<script lang="ts" setup>
import { Panel } from '@vue-flow/core'

const { centerNode } = useFlowCenter()
</script>
