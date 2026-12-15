const CART_KEY = 'vela.cart';

function isValidItem(item) {
  return (
    Number.isSafeInteger(item?.id) && item.id > 0 &&
    typeof item.title === 'string' &&
    typeof item.thumbnail === 'string' &&
    Number.isFinite(item.price) && item.price >= 0 &&
    Number.isInteger(item.quantity) && item.quantity > 0 &&
    Number.isInteger(item.stock) && item.quantity <= item.stock &&
    Number.isFinite(item.discountPercentage) &&
    item.discountPercentage >= 0 && item.discountPercentage <= 100
  );
}

export function loadCart() {
  try {
    const items = JSON.parse(localStorage.getItem(CART_KEY));
    if (!Array.isArray(items)) return [];

    const uniqueItems = new Map();
    for (const item of items) {
      if (isValidItem(item)) uniqueItems.set(item.id, item);
    }
    return Array.from(uniqueItems.values());
  } catch {
    return [];
  }
}

export function saveCart(items) {
  try {
    if (items.length === 0) {
      localStorage.removeItem(CART_KEY);
      return;
    }

    localStorage.setItem(CART_KEY, JSON.stringify(items));
  } catch {
    // The in-memory cart still works when storage is blocked or full.
  }
}
