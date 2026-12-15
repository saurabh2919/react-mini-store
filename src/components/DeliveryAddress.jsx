export function DeliveryAddress({ delivery }) {
  return (
    <>
      <p className="mt-2 font-semibold">{delivery.fullName}</p>
      <p>{delivery.addressLine1}</p>
      {delivery.addressLine2 && <p>{delivery.addressLine2}</p>}
      <p>{delivery.city}, {delivery.state} {delivery.postalCode}</p>
      <p>{delivery.country}</p>
    </>
  );
}
