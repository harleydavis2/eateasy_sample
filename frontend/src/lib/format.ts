// India specification
export function formatCurrency(amount: number): string {
  return Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount)
}
