export const formatBytes = (bytes: number, locale: Intl.LocalesArgument = 'en-US'): string => {
	if (!bytes) return '0'
	const units = ['byte', 'kilobyte', 'megabyte', 'gigabyte', 'terabyte']
	const i = Math.floor(Math.log(bytes) / Math.log(1024))
	const value = bytes / Math.pow(1024, i)

	const formatter = new Intl.NumberFormat(locale, {
		style: 'unit',
		unit: units[i],
		unitDisplay: 'short', // or 'narrow', 'long'
		maximumFractionDigits: 2,
	})

	return formatter.format(value)
}
