import { useVueFlow } from '@vue-flow/core'

export const useFlowCenter = () => {
	const { getNodes, setCenter } = useVueFlow()

	const centerNode = () => {
		const targetNode = getNodes.value.find((node) => node.id === 'main-svg')

		if (targetNode) {
			const centerX = targetNode.position.x + ((targetNode.dimensions.width as number) / 2 || 50)
			const centerY = targetNode.position.y + ((targetNode.dimensions.height as number) / 2 || 25)
			setCenter(centerX, centerY, { zoom: 1.2, duration: 800 })
		}
	}

	return { centerNode }
}
