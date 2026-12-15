import './OrderMetadata.css';

const dateFormat = new Intl.DateTimeFormat(undefined, {
  dateStyle: 'medium',
  timeStyle: 'short',
});

export function OrderMetadata({ order }) {
  return (
    <div className="order-metadata">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <time dateTime={order.placedAt}>
          {dateFormat.format(new Date(order.placedAt))}
        </time>
        <span className="order-status">
          <span className="sr-only">Order status: </span>
          {order.status}
        </span>
      </div>
      <p>Order ID <span className="break-all font-mono">{order.id}</span></p>
    </div>
  );
}
