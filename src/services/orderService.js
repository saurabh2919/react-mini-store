import { orderSchema } from '../schemas/orderSchema';
import { calculateCartTotals } from '../utils/cartUtils';
import { saveOrder } from '../utils/orderStorage';

export async function placeOrder({ userId, items, delivery, signal }) {
  if (!userId || !delivery || items.length === 0) {
    throw new Error('Review your cart and delivery details before placing an order.');
  }

  // Zod copies the checkout fields and drops cart-only data such as stock.
  const order = orderSchema.parse({
    id: crypto.randomUUID(),
    userId,
    items,
    delivery,
    totals: calculateCartTotals(items),
    placedAt: new Date().toISOString(),
    status: 'Placed',
  });

  // Simulate a server response without sending delivery details outside the browser.
  await new Promise((resolve) => setTimeout(resolve, 800));
  signal?.throwIfAborted();

  saveOrder(order);
  return order;
}
