# React & Related Libraries Guide

This document lists the React concepts and React-related libraries used in this project, explained in simple English along with the files where you can see them in action.

---

## Core React Concepts

### 1. Functional Components
- **Description:** Modern React building blocks written as plain JavaScript functions that return what should appear on the screen.
- **Used in:** `src/App.jsx`, `src/layouts/MainLayout.jsx`, `src/pages/HomePage.jsx`, `src/pages/ProductsPage.jsx`, `src/pages/NotFoundPage.jsx`, `src/components/Navbar.jsx`, `src/components/Footer.jsx`, `src/components/ProductCard.jsx`, `src/components/ProductGrid.jsx`, `src/components/ProductSkeleton.jsx`, `src/components/CategoryFilter.jsx`, `src/components/ProductSort.jsx`, `src/components/Pagination.jsx`

### 2. JSX (JavaScript XML)
- **Description:** A syntax that lets you write HTML-like tags directly inside JavaScript files to describe the user interface.
- **Used in:** All `.jsx` files across `src/pages/`, `src/components/`, `src/layouts/`, `src/context/`, `src/App.jsx`, and `src/main.jsx`

### 3. Props (Properties)
- **Description:** Inputs passed from a parent component to a child component so the child can display dynamic data or call parent functions.
- **Used in:** `src/components/ProductCard.jsx`, `src/components/ProductGrid.jsx`, `src/components/CategoryFilter.jsx`, `src/components/ProductSort.jsx`, `src/components/Pagination.jsx`, `src/context/SearchContext.jsx`

### 4. `useState` Hook
- **Description:** Lets a component remember and update local values (like the search draft or whether a mobile menu is open) and automatically re-render when they change.
- **Used in:** `src/components/Navbar.jsx`, `src/context/SearchContext.jsx`, `src/hooks/useDebounce.js`

### 5. `useEffect` Hook
- **Description:** Runs side effects after a component renders, such as starting a debounce timer or keeping the URL and search state in sync.
- **Used in:** `src/pages/ProductsPage.jsx`, `src/hooks/useDebounce.js`, `src/context/CartContext.jsx`

### 6. URL state
The catalog stores search, category, sort and page in the URL. A shared link opens the same results. Changing a filter removes the page parameter to return to page one. See `src/hooks/useCatalogParams.js`.

### 7. Derived data
When both search and category are active, TanStack Query caches all matches for the search. Its `select` function filters by category before slicing the current page. This keeps the total accurate and avoids another request when switching pages. See `src/hooks/useProducts.js`.

### 8. Context API (`createContext` and `useContext`)
- **Description:** Shares data (like the global search query) across many components without having to pass props down manually through every level.
- **Used in:** `src/context/SearchContext.jsx`, `src/context/CartContext.jsx`, `src/App.jsx`, `src/components/Navbar.jsx`, `src/pages/ProductsPage.jsx`

### 9. Custom Hooks
- **Description:** Reusable functions whose names start with `use` that package up React hooks and logic (such as debouncing or data fetching) so components stay clean.
- **Used in:** `src/hooks/useProducts.js`, `src/hooks/useCategories.js`, `src/hooks/useDebounce.js`, `src/context/SearchContext.jsx`

### 10. Conditional Rendering
- **Description:** Showing or hiding parts of the UI depending on the current state, such as displaying loading skeletons, error messages, empty states, or the product grid.
- **Used in:** `src/pages/ProductsPage.jsx`, `src/components/CategoryFilter.jsx`, `src/components/ProductGrid.jsx`, `src/components/Navbar.jsx`, `src/components/Pagination.jsx`

### 11. Lists and Keys
- **Description:** Rendering arrays of items (like product cards, category chips, or page buttons) using `.map()` and giving each item a unique `key` so React can track changes efficiently.
- **Used in:** `src/components/ProductGrid.jsx`, `src/components/CategoryFilter.jsx`, `src/components/ProductSort.jsx`, `src/components/Pagination.jsx`

### 12. Controlled Components
- **Description:** Form inputs (like the search box and sort dropdown) whose current value is controlled by React state rather than the browser DOM.
- **Used in:** `src/components/Navbar.jsx`, `src/components/ProductSort.jsx`

### 13. `StrictMode` and `createRoot`
- **Description:** `createRoot` attaches the React application to the HTML page, and `StrictMode` turns on extra development checks to help catch common bugs early.
- **Used in:** `src/main.jsx`

---

## React-Related Libraries

### 1. React Router (`react-router-dom`)
- **Description:** Handles client-side navigation between pages without full page reloads, supports nested layouts (`Outlet`), and reads or updates URL query parameters (`useSearchParams`).
- **Used in:** `src/App.jsx` (`BrowserRouter`, `Routes`, `Route`), `src/layouts/MainLayout.jsx` (`Outlet`), `src/components/Navbar.jsx` (`Link`, `NavLink`, `useNavigate`, `useLocation`), `src/hooks/useCatalogParams.js` (`useSearchParams`), `src/context/SearchContext.jsx` (`useMatch`)

### 2. TanStack Query (`@tanstack/react-query`)
- **Description:** Manages server data fetching, caching, loading and error states, request cancellation, and keeping previous data visible while new pages or filters load.
- **Used in:** `src/services/queryClient.js`, `src/App.jsx` (`QueryClientProvider`), `src/hooks/useProducts.js` (`useQuery`, `keepPreviousData`), `src/hooks/useCategories.js` (`useQuery`)

### 3. Motion (`motion`)
- **Description:** Provides smooth animations and interactive hover/tap effects for UI elements and mobile menus (`AnimatePresence` and `motion`).
- **Used in:** `src/components/Navbar.jsx`, `src/components/ProductCard.jsx`

### 4. Lucide React (`lucide-react`)
- **Description:** Supplies clean, lightweight SVG icons as React components (such as search, cart, arrows, stars, and alert icons).
- **Used in:** `src/components/Navbar.jsx`, `src/components/ProductCard.jsx`, `src/components/ProductSort.jsx`, `src/components/CategoryFilter.jsx`, `src/components/Pagination.jsx`, `src/pages/ProductsPage.jsx`, `src/pages/HomePage.jsx`, `src/pages/NotFoundPage.jsx`

## Module 3 — Product details

- **Dynamic routes** use one page for many products. For example, `/products/12` matches `/products/:id`. In `ProductDetailsPage.jsx`, `useParams()` returns the string `"12"`, which the page validates and converts to a number.
- **Query keys** keep each product's data separate. In `useProduct.js`, `['product', 12]` identifies product 12. Passing a null ID disables the request while keeping the hook call unconditional.
- **Local state** in `ProductGallery.jsx` tracks the selected image. The product ID serves as the gallery key so changing products resets the selection.
- **Navigation state** lets `ProductCard.jsx` pass the catalog query string to the details page. The return link restores the filters and page, or opens the full catalog for direct visits.

## Module 4 — Shopping cart

### 4.1 Sharing state with Context

`CartProvider` wraps the routes in `src/App.jsx`. The navbar, product details and cart page all read the same cart through `useCart()`. An empty array means the cart is empty. A missing provider triggers an error in the hook.

### 4.2 Managing changes with useReducer

In `src/context/CartContext.jsx`, React gives the provider the current items and a function for requesting changes.

```jsx
const [items, dispatch] = useReducer(cartReducer, null, loadCart);
```

The third argument is a lazy initializer. React calls `loadCart` to get the starting items when the provider initializes. After that, each action goes to `src/reducers/cartReducer.js`. The reducer is pure because it calculates the next state without changing the original array or writing to storage.

### 4.3 Adding a product

In `src/pages/ProductDetailsPage.jsx`, the button sends an action when clicked.

```jsx
dispatch({ type: 'ADD_ITEM', product });
```

The reducer finds the matching ID. A new product starts at one. Adding it again updates the existing row with the latest price and stock and increases the quantity if stock allows. Only fields needed by the cart are kept.

### 4.4 Deriving the navbar count

`src/components/Navbar.jsx` sums quantities on each render. Two shirts and three hats give a badge count of five, even though the array has only two rows.

```jsx
const itemCount = items.reduce((total, item) => total + item.quantity, 0);
```

The count needs no separate state or effect. JavaScript's `reduce` combines values into one result. React's `useReducer` manages state over time.

### 4.5 Rendering reusable components

`src/pages/CartPage.jsx` maps each item to a `CartItem` with a stable product ID as its key. The item arrives as a prop. The row gets `dispatch` from context. `OrderSummary` accepts totals in cents. Cart and checkout calculate them from current items, while confirmation uses the recorded totals.

### 4.6 Updating quantities without mutation

`src/components/CartItem.jsx` sends an action with the product ID. The controls disable at one and at the saved stock limit. The reducer also checks those limits.

| Action | How the reducer creates the next state |
| --- | --- |
| `INCREASE_QUANTITY` or `DECREASE_QUANTITY` | `map` copies the changed row with a new quantity and keeps the other rows |
| `REMOVE_ITEM` | `filter` keeps all rows except the requested ID |
| `CLEAR_CART` | Returns an empty array after successful checkout |

### 4.7 Calculating totals

`calculateCartTotals` in `src/utils/cartUtils.js` treats the listed price as the price before discounts. It calculates in cents and rounds the discount once per row. For two $15 items at 10% off, the subtotal is 3,000 cents, the discount is 300 cents and the total is 2,700 cents. `src/components/OrderSummary.jsx` formats this as $27.00 using `Intl.NumberFormat`.

### 4.8 Persisting the cart with useEffect

```jsx
useEffect(() => {
  saveCart(items);
}, [items]);
```

After the initial render and whenever the items array changes, the effect synchronizes browser storage. `src/utils/cartStorage.js` saves JSON under `vela.cart` and removes the key when the cart is empty. On refresh, it filters invalid rows and uses a JavaScript `Map` keyed by product ID to keep the last valid row for each product.

If storage is blocked or full, the cart still works in memory. Saved prices and stock are snapshots. Refreshing the browser alone does not fetch current inventory.

### 4.9 Conditional rendering and navigation

An empty cart shows a link to the catalog. With items present, the cart shows the order summary and a link to `/checkout`. A signed-in visit to checkout with an empty cart returns `<Navigate to="/cart" replace />`. Replacing the history entry prevents Back from reopening the blocked checkout page.

### 4.10 Following one update

Follow a click on **+** from `CartItem` to the reducer. The reducer returns a new array, React updates the quantity, navbar count and totals, then the effect saves the new cart. This is why the click handler only needs to dispatch one action.

## Module 5 — Authentication

Authentication answers “Who is signed in?” Follow a shopper who opens checkout with items in their cart. The app remembers the checkout address, asks the shopper to sign in, then takes them back to checkout.

### 5.1 Talking to DummyJSON

`src/services/api/authService.js` groups three requests. Each function checks the response before passing data to React.

| Function | Request | Purpose |
| --- | --- | --- |
| `loginUser` | `POST /auth/login` | Exchange demo credentials for a profile and two tokens |
| `getCurrentUser` | `GET /auth/me` | Ask which user the access token belongs to |
| `refreshSession` | `POST /auth/refresh` | Request fresh tokens using the refresh token |

### 5.2 Controlled inputs

In `src/pages/LoginPage.jsx`, each input gets its value from React state. Typing triggers `onChange`, which updates that state. The eye button switches the password field between hidden and visible without submitting the form.

### 5.3 Sharing the signed-in user

`AuthProvider` in `src/context/AuthContext.jsx` wraps the routes. A component can read the current profile and sign-in status with one hook.

```jsx
const { user, isAuthenticated, isRestoring, logout } = useAuth();
```

- `useState` holds the user and restoration status. Changing them updates the screen.
- `isAuthenticated` is calculated from whether a user exists.
- `useRef` keeps the current session available to Axios. Updating the tokens alone does not trigger a render.

### 5.4 Submitting the form

`handleSubmit` calls `preventDefault()` to keep the browser on the page. It disables submission while waiting, then calls `setSession` on success. A rejected login shows a message. Leaving the form cancels the pending request using `AbortController`, so a delayed response cannot sign the shopper in later.

### 5.5 Restoring a session

`src/utils/authStorage.js` saves only the two demo tokens in `sessionStorage` under `vela.auth`. The password stays out of storage. On reload, an effect reads those tokens and requests the current profile. While that check runs, `isRestoring` prevents a premature redirect. If storage is blocked, the session works in memory until reload.

### 5.6 Refreshing tokens with Axios interceptors

An interceptor is a function Axios runs before sending a request or when handling a response. In `src/services/api/authInterceptors.js`, the request interceptor attaches the access token to protected requests. Public catalog, login and refresh requests use a separate client.

If the API rejects the access token, the response interceptor uses the refresh token to request a new pair and retries the original request once. Concurrent requests share one refresh. A rejected refresh signs the user out. A temporary network failure leaves saved tokens available for a later reload.

Refresh happens when a protected API request needs it. There is no background timer. Currently the profile check is the protected API call.

### 5.7 Updating the navbar

`NavbarAccount` in `src/components/Navbar.jsx` reads the shared state. It shows a loading placeholder, a Sign In link or the user's name and avatar. If the photo fails, the first letter of the name takes its place.

### 5.8 Signing out

`logout()` calls `setSession(null)`. This clears the local tokens and profile and leaves the cart intact. Each login has its own identity so an earlier refresh response cannot restore a session after logout. Signing out here only clears the browser session.

### 5.9 Protecting routes and returning after login

`src/components/ProtectedRoute.jsx` wraps `/checkout` and `/orders` in `src/App.jsx`. It waits for restoration, then renders the matched page through `Outlet` or redirects to login using `Navigate`. The requested path, query and hash travel in router state.

```jsx
<Navigate to={state?.from ?? '/products'} replace />
```

After login, this returns the shopper to the requested page. Direct sign-in defaults to the catalog. The checkout page separately checks whether the cart is empty.

### 5.10 What the demo covers

The route guard controls which pages React displays. A production backend must also check permissions for each private request. Checkout simulates an order. Order history reads the signed-in user’s saved orders from this browser. Use demo credentials only.

## Module 6 — Checkout

### 6.1 Choosing the form tools

React Hook Form tracks inputs and errors. Zod describes valid delivery details. The `zodResolver` adapter from `@hookform/resolvers/zod` translates Zod's feedback into errors React Hook Form can display.

### 6.2 Opening checkout

`src/pages/CheckoutPage.jsx` reads the account from `useAuth()` and the cart from `useCart()`. The protected route handles sign-in. A shopper who opens checkout with an empty cart returns to the cart page.

### 6.3 Registering inputs

In `src/components/DeliveryForm.jsx`, `useForm` supplies `register`. Spreading its result on an input connects that field to the form. The field name must match the schema key.

```jsx
<input type="email" {...register('email')} />
```

The form uses `defaultValues` to prefill the shopper's name and email. Both remain editable.

### 6.4 Validating delivery details

`src/schemas/deliverySchema.js` trims spaces, checks required fields and validates the email, phone and postal code. For example, the phone rule counts digits while allowing common punctuation. A blank apartment number is fine. These are basic format checks and cannot verify a real address.

### 6.5 Showing errors

With `mode: 'onTouched'`, validation starts when the shopper leaves a field and continues as they edit it. Each field reads its message from `errors[name]?.message`. The input uses `aria-invalid` to mark an error and `aria-describedby` to connect it to the message.

### 6.6 Reviewing the order

The review button sits beside the totals. Its HTML `form="delivery-form"` attribute connects it to the form in the other column. React Hook Form's `handleSubmit(onReview)` validates all fields before passing the cleaned values to the checkout page. Editing a field clears the preview so the shopper reviews the latest address.

### 6.7 Placing a demo order

TanStack Query's `useMutation` tracks an action initiated by the shopper. Calling `order.mutate(...)` runs `placeOrder` in `src/services/orderService.js`. It calculates totals in cents and copies the order details before the simulated 800 millisecond delay. The result includes the order ID, user ID, items, delivery details, totals, time and status. Everything runs in the browser.

### 6.8 Preventing duplicate clicks and handling failures

- A ref stores an `AbortController` immediately, blocking another click before React updates the button.
- While `isPending` is true, the form and order button are disabled. Leaving checkout during the delay signals cancellation. The service checks that signal before returning an order.
- If placing the order fails, the ref resets and the shopper can retry with the same details. Editing the form also clears the previous error.

### 6.9 Clearing the cart and showing confirmation

Once `isSuccess` is true, checkout renders `OrderConfirmation` before checking for an empty cart. An effect then dispatches `CLEAR_CART`. The confirmation uses the recorded totals from `order.data.totals`, so the total stays visible after the navbar count drops to zero. Both review and confirmation reuse `DeliveryAddress` and `OrderSummary`.

### 6.10 Following an example

Suppose you enter an incomplete email and select **Review delivery details**. The form shows the email error. Correct it and review again to see the address and **Place demo order** button. A successful submission shows the confirmation and empties the cart.

No payment or shipping occurs. The confirmation lasts only while the checkout page stays open. The order and delivery details remain in this browser under `vela.orders.<userId>`. If saving fails, checkout keeps the cart and form available for retry.

## Module 7 — Order history

### 7.1 Defining an order

`src/schemas/orderSchema.js` describes the data needed to reopen an order. Zod checks the order ID, user ID, timestamp, status, purchased items, delivery information and totals. The demo currently has one status, `Placed`.

### 7.2 Identifying each purchase

`placeOrder` in `src/services/orderService.js` calls `crypto.randomUUID()` once per order attempt. Two purchases of the same product get different order IDs. The product ID identifies the item, while the order ID identifies the purchase.

### 7.3 Saving a snapshot

Suppose a shopper buys two $15 items at 10% off. The order records a unit price of $15, quantity of two and a total of 2,700 cents. If the catalog price later changes to $20, the order still shows $27. Zod copies the fields in the schema and leaves out temporary cart information such as stock.

### 7.4 Storing orders by account

`src/utils/orderStorage.js` uses a separate localStorage key for each account. For example, user 42 has `vela.orders.42`. The value is a JSON array with the newest saved order first. Saving an existing order ID again leaves the list unchanged.

### 7.5 Connecting storage to checkout

After the simulated delay, `placeOrder` checks for cancellation and calls `saveOrder(order)` before returning success. If writing fails, the mutation reports an error and the cart remains available for retry.

### 7.6 Loading history

`src/hooks/useOrders.js` reads the current user from Auth Context. The query key `['orders', userId]` keeps each account's results separate. The query runs locally, including offline, and reads storage again when the page opens. `OrderHistoryPage` maps orders to cards using the order ID as the React key.

### 7.7 Opening one order

React Router matches `/orders/:orderId`. In `OrderDetailsPage`, `useParams()` gets the ID from the URL and `find()` looks for it in the signed-in user's orders. This also works when reopening a saved link in the same browser after signing in.

### 7.8 Reusing components and formatting

- `OrderMetadata` displays the purchase time in the browser's local format, the status and the ID.
- `OrderItems` displays the current cart at checkout and the saved items on the details page. The parent chooses which items to pass as props.
- `formatPrice` accepts dollars and `formatCents` accepts whole cents. Both display USD.
- `DeliveryAddress` and `OrderSummary` reuse the saved address and totals.

### 7.9 Distinguishing empty, missing and damaged data

A missing storage key means the account has no saved orders here. A missing order ID shows the same unavailable message regardless of who owns it. If storage is unreadable, records fail validation or an owner ID differs, the app reports an error and avoids overwriting the history.

### 7.10 Following an order across sessions

After checkout, follow **View orders** and then **View details**. Signing out clears the session while the orders remain in this browser. Signing in as another shopper selects a different storage key. Clearing the site's browser data removes the saved orders.

Use sample delivery details only. Anyone with access to browser storage can inspect or edit these records. A production store would keep orders on a server and check ownership on each request.

## Module 8 — Polish and resilience

### 8.1 Loading placeholders

`Skeleton.jsx` draws a placeholder. `ProductSkeleton.jsx` combines several placeholders into the shape of a product card. While data loads, `ProductGrid.jsx` marks the grid as busy and announces “Loading products” once for the whole grid.

### 8.2 Empty and error states

A successful search can return zero matches. A failed request leaves the result unknown. `PageState.jsx` shares the layout while letting each page offer the right action. `EmptyState` accepts children such as a link, and `ErrorState` shows a retry button when given an `onRetry` function.

### 8.3 Quick view

Follow a click from `ProductCard.jsx` to `ProductGrid.jsx`. The grid remembers only the selected ID and looks up the product in the current results.

```jsx
const [selectedId, setSelectedId] = useState(null);
const selectedProduct = products.find((product) => product.id === selectedId);
```

If the product disappears from the results, the lookup returns `undefined`. In `QuickView.jsx`, an effect closes the native dialog through a ref. When a product is selected, the dialog reuses `ProductGallery` and `ProductInfo` without another product request.

### 8.4 Toast notifications

`useToast()` returns a function that displays a short message. In `ToastContext.jsx`, an effect starts a four-second timer. Its cleanup cancels the previous timer so an older message cannot dismiss a newer one. Quick view has its own provider so feedback appears inside the active dialog.

### 8.5 Motion preferences

`AnimatePresence` lets a toast finish its exit animation before it disappears. In `main.jsx`, `MotionConfig reducedMotion="user"` respects the device's reduced motion preference. Opacity fades can still run.

### 8.6 Responsive forms

A media query checks the viewport. A container query checks the space available to a component. Look for `@container (min-width: 27rem)` in `DeliveryForm.css`. This lets the form adapt when the order summary takes up part of a wide screen.

### 8.7 Keyboard navigation

The skip link in `MainLayout.jsx` lets keyboard users jump past the navbar. Quick view uses a native `<dialog>` so Escape closes it. Its `onClose` handler clears the selected ID, keeping React in sync with the browser.

### 8.8 Missing pages

The `*` route in `App.jsx` renders `NotFoundPage` for unknown paths. Compare `/unknown` with `/products/abc`. The second path matches the product route, so the details page handles the invalid ID.

### 8.9 Avoiding unnecessary work

`memo` lets React skip rendering a product card or cart item when its props stay the same. The grid passes the same `setSelectedId` function to every card. Opening Quick view can then update the grid while unchanged cards skip work.

`ProductsPage.jsx` also passes `enabled: !checkingCategory` to the products hook. This delays the request while the page checks a category from the URL.

### 8.10 Shared styles

`variables.css` defines reusable values for the design. `global.css` uses shared classes such as `.store-page` and `.store-panel` to keep page layouts consistent. Component CSS handles details specific to one component.

### 8.11 Following a shopper's path

Start with a filtered catalog, open Quick view and choose **View full details**. The link passes `catalogSearch` in navigation state so the details page can build a return link with the same filters. Compare that with opening the details URL directly, where the page needs a fallback link.
