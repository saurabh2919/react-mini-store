import { z } from 'zod';
import { deliverySchema } from './deliverySchema';

// Keep the unit price in dollars, matching the catalog and cart.
const orderItemSchema = z.object({
  id: z.number().int().positive(),
  title: z.string().min(1),
  thumbnail: z.string(),
  price: z.number().nonnegative(),
  discountPercentage: z.number().min(0).max(100),
  quantity: z.number().int().positive(),
});

// calculateCartTotals returns whole cents for all three amounts.
const cents = z.number().int().nonnegative();

export const orderSchema = z.object({
  id: z.uuid(),
  userId: z.number().int().positive(),
  placedAt: z.iso.datetime(),
  status: z.literal('Placed'),
  items: z.array(orderItemSchema).min(1),
  delivery: deliverySchema,
  totals: z.object({
    subtotal: cents,
    discount: cents,
    total: cents,
  }),
});
