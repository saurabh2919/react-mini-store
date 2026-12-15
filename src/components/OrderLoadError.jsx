export function OrderLoadError({ onRetry }) {
  return (
    <div className="order-history-card mt-4" role="alert">
      <h2 className="text-lg font-semibold">Couldn’t load your orders</h2>
      <p className="mt-2">
        Browser storage may be blocked or the saved order data may be damaged.
      </p>
      <button type="button" className="btn btn-outline mt-4" onClick={onRetry}>
        Retry
      </button>
    </div>
  );
}
