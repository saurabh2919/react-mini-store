import { z } from 'zod';

function requiredText(message) {
  return z.string().trim().min(1, message);
}

function hasValidDigitCount(phone) {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export const deliverySchema = z.object({
  fullName: requiredText('Enter your full name.'),
  email: requiredText('Enter your email address.').pipe(
    z.email('Enter a valid email address.'),
  ),
  phone: requiredText('Enter your phone number.')
    .regex(/^\+?[0-9 ().-]+$/, 'Use digits, spaces, parentheses, dots or hyphens, with an optional leading +.')
    .refine(hasValidDigitCount, 'Enter a phone number with 7 to 15 digits.'),
  addressLine1: requiredText('Enter your street address.'),
  addressLine2: z.string().trim().optional(),
  city: requiredText('Enter your city.'),
  state: requiredText('Enter your state or province.'),
  postalCode: requiredText('Enter your postal code.').regex(
    /^[\p{L}\p{N}][\p{L}\p{N} -]*$/u,
    'Start with a letter or number and use only letters, numbers, spaces or hyphens.',
  ),
  country: requiredText('Enter your country.'),
});
