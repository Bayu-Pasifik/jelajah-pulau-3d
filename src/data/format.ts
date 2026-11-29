const rupiah = new Intl.NumberFormat('id-ID')

export function formatPrice(amount: number): string {
  return `Rp ${rupiah.format(amount)}`
}
