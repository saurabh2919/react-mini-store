# Vela store project guide

Vela is a React 19 practice store written in JavaScript. Shoppers browse DummyJSON products, build a cart, sign in and place demo orders. No payment is taken and nothing ships.

## Where to start

1. [main.jsx](src/main.jsx) mounts React and configures Motion.
2. [App.jsx](src/App.jsx) connects the query cache, shared state providers and routes.
3. [MainLayout.jsx](src/layouts/MainLayout.jsx) wraps the active page with navigation, notifications and the footer.

For setup see [README.md](README.md). For step-by-step explanations see [REACT.md](REACT.md).

## Browsing and product details

| Feature | How it works | Start with |
| --- | --- | --- |
| Home and navigation `/` | React Router renders pages inside a shared layout with a responsive navbar, mobile menu and footer. | [HomePage.jsx](src/pages/HomePage.jsx), [MainLayout.jsx](src/layouts/MainLayout.jsx), [Navbar.jsx](src/components/Navbar.jsx), [Footer.jsx](src/components/Footer.jsx) |
| Catalog `/products` | TanStack Query fetches and caches pages of products through Axios. The grid maps results to cards. | [ProductsPage.jsx](src/pages/ProductsPage.jsx), [useProducts.js](src/hooks/useProducts.js), [productService.js](src/services/api/productService.js), [ProductGrid.jsx](src/components/ProductGrid.jsx) |
| Search | Context shares the navbar draft. A 350 ms debounce waits for a pause in typing before updating the catalog URL. | [Navbar.jsx](src/components/Navbar.jsx), [SearchContext.jsx](src/context/SearchContext.jsx), [useDebounce.js](src/hooks/useDebounce.js) |
| Categories, sorting and pagination | Category chips come from DummyJSON. Search, category, price or title sorting and page live in URL parameters so shared links and Back or Forward restore the view. | [CategoryFilter.jsx](src/components/CategoryFilter.jsx), [ProductSort.jsx](src/components/ProductSort.jsx), [Pagination.jsx](src/components/Pagination.jsx), [useCatalogParams.js](src/hooks/useCatalogParams.js) |
| Combined filters | The catalog waits for category validation. With both search and category active, the query filters cached search matches before counting and slicing the page. | [ProductsPage.jsx](src/pages/ProductsPage.jsx), [useCategories.js](src/hooks/useCategories.js), [useProducts.js](src/hooks/useProducts.js) |
| Product details `/products/:id` | The page validates the ID from `useParams` and fetches that product. It shows price, discount, rating, stock and specifications. The return link restores catalog filters. | [ProductDetailsPage.jsx](src/pages/ProductDetailsPage.jsx), [useProduct.js](src/hooks/useProduct.js), [ProductInfo.jsx](src/components/ProductInfo.jsx) |
| Image gallery and quick view | Local state tracks the selected thumbnail. The grid opens a native dialog using the selected product from its results and reuses the gallery and product info. | [ProductGrid.jsx](src/components/ProductGrid.jsx), [QuickView.jsx](src/components/QuickView.jsx), [ProductGallery.jsx](src/components/ProductGallery.jsx) |

## Cart, account and orders

| Feature | How it works | Start with |
| --- | --- | --- |
| Cart `/cart` | Context shares items. A reducer handles adding, removing and changing quantities, merges duplicate products and enforces stock limits. The navbar sums quantities. | [CartContext.jsx](src/context/CartContext.jsx), [cartReducer.js](src/reducers/cartReducer.js), [CartItem.jsx](src/components/CartItem.jsx), [Navbar.jsx](src/components/Navbar.jsx) |
| Cart totals and persistence | An effect saves cart changes. The cart and checkout derive subtotal, discounts and total from items in cents, rounding discounts per line. | [CartPage.jsx](src/pages/CartPage.jsx), [cartStorage.js](src/utils/cartStorage.js), [cartUtils.js](src/utils/cartUtils.js), [OrderSummary.jsx](src/components/OrderSummary.jsx) |
| Sign in and out `/login` | Controlled inputs collect demo credentials. Auth Context shares the user with the navbar, restores the session and handles logout. Axios interceptors handle token refresh. | [LoginPage.jsx](src/pages/LoginPage.jsx), [AuthContext.jsx](src/context/AuthContext.jsx), [authService.js](src/services/api/authService.js), [authInterceptors.js](src/services/api/authInterceptors.js) |
| Protected pages | A route wrapper waits for session restoration and redirects guests to login. After sign-in they return to the requested checkout or order page. | [App.jsx](src/App.jsx), [ProtectedRoute.jsx](src/components/ProtectedRoute.jsx), [LoginPage.jsx](src/pages/LoginPage.jsx) |
| Delivery and review `/checkout` | Empty carts return to the cart page. React Hook Form gathers delivery details, Zod validates them, and local state switches the form to an order review. | [DeliveryForm.jsx](src/components/DeliveryForm.jsx), [deliverySchema.js](src/schemas/deliverySchema.js), [CheckoutPage.jsx](src/pages/CheckoutPage.jsx) |
| Mock order placement | A ref blocks duplicate submissions while `useMutation` tracks progress and errors. A successful save clears the cart and displays confirmation. | [CheckoutPage.jsx](src/pages/CheckoutPage.jsx), [orderService.js](src/services/orderService.js), [OrderConfirmation.jsx](src/components/OrderConfirmation.jsx) |
| History `/orders` | A query reads the signed-in user's saved orders. The list shows order IDs, dates, totals and status, with separate empty and storage error states. | [OrderHistoryPage.jsx](src/pages/OrderHistoryPage.jsx), [useOrders.js](src/hooks/useOrders.js), [orderStorage.js](src/utils/orderStorage.js) |
| Order details `/orders/:orderId` | The page looks up the ID in that user's orders. Each order has a UUID and a snapshot of items, prices, quantities, totals and delivery details. | [OrderDetailsPage.jsx](src/pages/OrderDetailsPage.jsx), [orderSchema.js](src/schemas/orderSchema.js), [OrderItems.jsx](src/components/OrderItems.jsx), [DeliveryAddress.jsx](src/components/DeliveryAddress.jsx) |

## Shared interface behavior

| Feature | How it works | Start with |
| --- | --- | --- |
| Loading, errors and missing pages | Shared skeletons fill loading areas. Reusable states explain empty results and errors, with retry where available. Unmatched routes show a 404 page. | [Skeleton.jsx](src/components/Skeleton.jsx), [PageState.jsx](src/components/PageState.jsx), [NotFoundPage.jsx](src/pages/NotFoundPage.jsx) |
| Notifications and animations | `useToast` displays dismissible messages for four seconds. Motion animates transitions and respects reduced motion preferences. | [ToastContext.jsx](src/context/ToastContext.jsx), [main.jsx](src/main.jsx), [QuickView.jsx](src/components/QuickView.jsx) |
| Responsive design and accessibility | Shared CSS variables, media queries and container queries adapt the layout. A skip link, focus management, screen reader announcements and Escape support help keyboard users. | [MainLayout.jsx](src/layouts/MainLayout.jsx), [global.css](src/styles/global.css), [DeliveryForm.css](src/components/DeliveryForm.css), [QuickView.jsx](src/components/QuickView.jsx) |
| Rendering performance | `memo` lets product cards and cart rows skip rendering when their props are unchanged. The grid passes a stable selection setter to each card. | [ProductCard.jsx](src/components/ProductCard.jsx), [CartItem.jsx](src/components/CartItem.jsx), [ProductGrid.jsx](src/components/ProductGrid.jsx) |

## What survives a reload

- **Catalog** — The URL stores `q`, `category`, `sortBy`, `order` and `page`. TanStack Query caches API results in memory.
- **Cart** — `localStorage` key `vela.cart` is shared across accounts in this browser profile.
- **Login** — `sessionStorage` key `vela.auth` keeps the session in the current tab.
- **Orders** — `localStorage` key `vela.orders.<userId>` groups orders by demo account. Signing out leaves them on the device. Anyone with access to browser storage can inspect delivery details, so use fictional data.
