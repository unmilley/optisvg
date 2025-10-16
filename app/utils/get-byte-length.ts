export const getByteLength = (svgCode: string): number => {
	// return new Blob([svgCode], { type: 'image/svg+xml' }).size
	return new Blob([svgCode]).size
}
