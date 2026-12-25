export const formatNumber = (number) => {
    return Intl.NumberFormat('en', {
        notation: 'compact',
        maximumFractionDigits: 1
    }).format(number)
}
