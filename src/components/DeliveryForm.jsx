import { Truck } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { deliverySchema } from '../schemas/deliverySchema';
import './DeliveryForm.css';

const fields = [
  { name: 'fullName', label: 'Full name', autoComplete: 'name', wide: true },
  { name: 'email', label: 'Email address', autoComplete: 'email', type: 'email' },
  { name: 'phone', label: 'Phone number', autoComplete: 'tel', type: 'tel' },
  { name: 'addressLine1', label: 'Street address', autoComplete: 'address-line1', wide: true },
  {
    name: 'addressLine2',
    label: 'Apartment, suite or unit (optional)',
    autoComplete: 'address-line2',
    wide: true,
    optional: true,
  },
  { name: 'city', label: 'City', autoComplete: 'address-level2' },
  { name: 'state', label: 'State or province', autoComplete: 'address-level1' },
  { name: 'postalCode', label: 'Postal code', autoComplete: 'postal-code' },
  { name: 'country', label: 'Country', autoComplete: 'country-name' },
];

export function DeliveryForm({ user, onReview, onEdit }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(deliverySchema),
    mode: 'onTouched',
    defaultValues: {
      fullName: [user.firstName, user.lastName].filter(Boolean).join(' '),
      email: user.email ?? '',
    },
  });

  return (
    <form
      id="delivery-form"
      className="store-panel store-form delivery-form"
      aria-labelledby="delivery-heading"
      noValidate
      onSubmit={handleSubmit(onReview)}
      onChange={onEdit}
    >
      <h2 id="delivery-heading" className="flex items-center gap-2">
        <Truck size={20} aria-hidden="true" /> Delivery information
      </h2>
      <p className="checkout-note mt-2">
        Use sample details. This demo saves your order and delivery details in this browser.
      </p>

      <div className="delivery-fields">
        {fields.map(({ name, label, type, autoComplete, wide, optional }) => {
          const id = `delivery-${name}`;
          const message = errors[name]?.message;

          return (
            <div key={name} className={wide ? 'delivery-wide' : undefined}>
              <label htmlFor={id}>{label}</label>
              <input
                id={id}
                type={type ?? 'text'}
                autoComplete={`shipping ${autoComplete}`}
                required={!optional}
                aria-invalid={Boolean(message)}
                aria-describedby={message ? `${id}-error` : undefined}
                {...register(name)}
              />
              {message && (
                <p className="delivery-error" id={`${id}-error`} role="alert">
                  {message}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </form>
  );
}
