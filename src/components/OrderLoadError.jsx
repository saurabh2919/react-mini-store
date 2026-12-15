import { ErrorState } from './PageState';

export function OrderLoadError({ onRetry, isRetrying }) {
  return (
    <ErrorState
      title="Couldn’t load your orders"
      message="Browser storage may be blocked or the saved order data may be damaged."
      onRetry={onRetry}
      isRetrying={isRetrying}
    />
  );
}
