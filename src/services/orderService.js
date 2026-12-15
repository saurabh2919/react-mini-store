import { calculateCartTotals } from '../utils/cartUtils';

export async function placeOrder({ userId, items, delivery, signal }) {
  if (!userId || !delivery || items.length === 0) {
    throw new Error('Review your cart and delivery details before placing an order.');
  }

  // Simulate a server response without sending delivery details outside the browser.
  await new Promise((resolve) => setTimeout(resolve, 800));
  signal?.throwIfAborted();

  return {
    userId,
    items,
    delivery,
    totals: calculateCartTotals(items),
    placedAt: new Date().toISOString(),
    status: 'Placed',
  };
}
