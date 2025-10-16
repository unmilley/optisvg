import { imageSize } from 'image-size'

const getSize = (svgCode: string): { width: number; height: number } => {
	const { width, height } = imageSize(new TextEncoder().encode(svgCode))
	if (width === null || height === null) {
		throw new Error(`Couldn't determine SVG dimensions.`)
	}

	return { width, height }
}

const svgToDataUri = (svgCode: string, encode: boolean = true): string => {
	const cleanedSvg = svgCode.trim().replace(/\s+/g, ' ')

	const encodedSvg = (svgCode: string): string => {
		if (encode) return encodeURIComponent(svgCode).replace(/'/g, '%27').replace(/"/g, '%22')
		return svgCode
			.replace(/#/g, '%23')
			.replace(/{/g, '%7B')
			.replace(/}/g, '%7D')
			.replace(/</g, '%3C')
			.replace(/>/g, '%3E')
	}

	return `data:image/svg+xml;charset=utf-8,${encodedSvg(cleanedSvg)}`
}

export { getSize, svgToDataUri }
