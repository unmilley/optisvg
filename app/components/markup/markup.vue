<template>
	<div class="flex flex-col h-full w-[inherit]">
		<actions @open-svg="emits('openSvg')" />

		<codemirror
			class="v-codemirror"
			v-model="optimizedSvg"
			:placeholder
			:style="{ width: '100%', height: '100%', paddingBottom: '2.5rem' }"
			:indent-with-tab="true"
			:disabled="!settingsState.isEditable"
			:tab-size="2"
			:extensions="extensions"
			@ready="handleReady"
			@change="emits('change', $event)"
		/>
	</div>
</template>

<script lang="ts" setup>
import { html } from '@codemirror/lang-html'
import { xml } from '@codemirror/lang-xml'
import { EditorState } from '@codemirror/state'
import { oneDark } from '@codemirror/theme-one-dark'
import { EditorView } from 'codemirror'
import { espresso } from 'thememirror'
import { Codemirror } from 'vue-codemirror'
import { StateMarkupSettings } from '~/constants/state-keys'
import type { MarkupSettings } from '~/types'

const emits = defineEmits<{ openSvg: []; change: [string] }>()

const placeholder = '<svg svg xmlns="http://www.w3.org/2000/svg" ... '

const optimizedSvg = defineModel<string>({ required: true })

const colorMode = useColorMode()

const htmlExtension = html()
const xmlExtension = xml()
const lineWrapping = EditorView.lineWrapping

const baseExtensions = [htmlExtension, xmlExtension, lineWrapping]

const extensions = computed(() => {
	return colorMode.value === 'dark' ? [...baseExtensions, oneDark] : [...baseExtensions, espresso]
})

const view = shallowRef<EditorView>()
const handleReady = (payload: { view: EditorView; state: EditorState; container: HTMLDivElement }) => {
	view.value = payload.view
}

const settingsState = useState<Pick<MarkupSettings, 'isEditable'>>(StateMarkupSettings, () => ({ isEditable: false }))
</script>

<style>
.v-codemirror * {
	font-family: var(--font-fira) !important;
}
.cm-editor {
	font-size: 0.75rem;
}
.cm-editor,
.cm-gutters,
.cm-activeLineGutter {
	background: var(--color-base-100) !important;
}
.cm-gutters {
	color: var(--color-base-content) !important;
}
.cm-activeLine {
	background: transparent !important;
}
.cm-gutter.cm-foldGutter {
	opacity: 0;
}
</style>
