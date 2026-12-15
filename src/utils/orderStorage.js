import { orderSchema } from '../schemas/orderSchema';

const historySchema = orderSchema.array();

export class OrderStorageError extends Error {}

function orderKey(userId) {
  if (!Number.isSafeInteger(userId) || userId < 1) {
    throw new Error('A valid user ID is required for order history.');
  }
  return `vela.orders.${userId}`;
}

export function loadOrders(userId) {
  const key = orderKey(userId);
  let records;
  try {
    const saved = localStorage.getItem(key);
    if (saved === null) return [];
    records = JSON.parse(saved);
  } catch {
    throw new OrderStorageError('Could not read order history from this browser.');
  }

  // Never treat a damaged history as empty and overwrite it on the next save.
  const result = historySchema.safeParse(records);
  if (!result.success || result.data.some((order) => order.userId !== userId)) {
    throw new OrderStorageError('The saved order history is invalid.');
  }
  return result.data;
}

export function saveOrder(order) {
  const snapshot = orderSchema.parse(order);
  const orders = loadOrders(snapshot.userId);
  if (orders.some((saved) => saved.id === snapshot.id)) return;

  try {
    localStorage.setItem(orderKey(snapshot.userId), JSON.stringify([snapshot, ...orders]));
  } catch {
    throw new OrderStorageError('Could not save the order. Check browser storage settings and available space.');
  }
}
