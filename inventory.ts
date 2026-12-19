export function reserve(stock: number, requested: number) {
  if (!Number.isInteger(requested) || requested <= 0) {
    throw new RangeError('Expected a positive quantity')
  }
  if (stock < requested) return { ok: false, remaining: stock }
  return { ok: true, remaining: stock - requested }
}
