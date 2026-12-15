function changeQuantity(items, id, change) {
  return items.map((item) => {
    if (item.id !== id) return item;

    const quantity = item.quantity + change;
    if (quantity < 1 || quantity > item.stock) return item;

    return { ...item, quantity };
  });
}

export function cartReducer(items, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product } = action;
      if (product.stock < 1) return items;

      const existing = items.find((item) => item.id === product.id);
      if (existing && existing.quantity >= product.stock) return items;

      // Use the latest product details even when the cart was restored from storage.
      const cartItem = {
        id: product.id,
        title: product.title,
        thumbnail: product.thumbnail ?? '',
        price: product.price,
        discountPercentage: product.discountPercentage ?? 0,
        stock: product.stock,
        quantity: existing ? existing.quantity + 1 : 1,
      };

      if (!existing) return [...items, cartItem];
      return items.map((item) => item.id === product.id ? cartItem : item);
    }

    case 'INCREASE_QUANTITY':
      return changeQuantity(items, action.id, 1);

    case 'DECREASE_QUANTITY':
      return changeQuantity(items, action.id, -1);

    case 'REMOVE_ITEM':
      return items.filter((item) => item.id !== action.id);

    case 'CLEAR_CART':
      return [];

    default:
      return items;
  }
}
