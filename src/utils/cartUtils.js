export function calculateCartTotals(items) {
  let subtotal = 0;
  let discount = 0;

  // Work in cents and round the discount once per cart line.
  for (const { price, quantity, discountPercentage = 0 } of items) {
    const lineSubtotal = Math.round(price * 100) * quantity;
    const discountBasisPoints = Math.round(discountPercentage * 100);
    subtotal += lineSubtotal;
    discount += Math.round((lineSubtotal * discountBasisPoints) / 10_000);
  }

  return { subtotal, discount, total: subtotal - discount };
}
