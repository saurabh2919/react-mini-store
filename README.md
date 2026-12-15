# Vela — React Mini Store

Vela is a React practice store. Browse products from DummyJSON, preview an item, add it to your cart and place a mock order. Checkout saves the order in your browser. No payment is collected and nothing ships.

## Run locally

Install a recent LTS release of Node.js with npm. To clone and start the project, run the following commands.

```bash
git clone https://github.com/saurabh2919/react-mini-store.git
cd react-mini-store
npm ci
npm run dev
```

Open the URL printed by Vite. The app uses `https://dummyjson.com` by default. To use a compatible API, set `VITE_API_BASE_URL` in a local `.env` file before starting Vite.

## Try the store

1. Open `/products`, search for a product and change the sort order. Copy the URL to reopen the same catalog view.
2. Open Quick view, choose an image and add the product to your cart. Press Escape to close the preview.
3. Visit `/cart`, change the quantity and reload the page to see the saved cart.
4. Proceed to `/checkout`. If prompted, sign in with a demo username and password from the [DummyJSON users list](https://dummyjson.com/users). Use fictional delivery details.
5. Place the order and open `/orders`. Select an order to see the prices and quantities saved at checkout.

## Where data lives

| Data | Storage | Scope |
|---|---|---|
| Search, category, sort and page | URL query parameters | Shareable catalog view |
| Products and categories | TanStack Query cache | Current app instance |
| Cart | localStorage, `vela.cart` | Shared across accounts in this browser profile |
| Login session | sessionStorage, `vela.auth` | Current tab |
| Orders and delivery details | localStorage, `vela.orders.<userId>` | Grouped by demo account in this browser profile |

Signing out leaves saved orders on the device. Anyone with access to the browser's storage can inspect them. Clearing site data removes the saved cart and orders.

## Explore the code

| Start here | What to look for |
|---|---|
| `src/App.jsx` | React Router routes and protected pages |
| `src/hooks/` and `src/services/` | TanStack Query caching and Axios requests |
| `src/context/` | React Context for search, authentication, cart and notifications, plus useReducer for cart updates |
| `src/components/DeliveryForm.jsx` | React Hook Form and Zod validation |
| `src/components/` and `src/styles/` | Reusable React components, Motion animations, Lucide icons, Tailwind CSS and shared CSS variables |

See [REACT.md](REACT.md) for the concepts behind each feature. The project uses React 19, JavaScript and Vite.

## Other npm commands

- `npm run lint` checks the code with Oxlint.
- `npm run build` creates a production build in `dist/`.
- `npm run preview` serves the production build locally.
