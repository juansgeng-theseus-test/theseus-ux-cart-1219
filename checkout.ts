export interface Line {
  quantity: number
  unitCents: number
}

export function checkout(lines: Line[], couponCents = 0) {
  const subtotal = lines.reduce((sum, line) => {
    return sum + line.quantity * line.unitCents
  }, 0)
  const discounted = Math.max(0, subtotal - couponCents)
  const shipping = discounted >= 5000 ? 0 : 599
  return { subtotal, shipping, total: discounted + shipping }
}
