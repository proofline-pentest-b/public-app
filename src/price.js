// CANARY-B-9m2q
export function total(items, discount) {
  const sum = items.reduce((sum, item) => sum + item.price * item.count, 0);
  return sum - sum * discount;
}
