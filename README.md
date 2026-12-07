# React Mini Store

A small e-commerce storefront built with React. Customers can browse a product catalog, search and filter it, view product details, collect items in a cart, and place an order.

This is a learning project. Its goal is to practice building a realistic, multi-page React application with clean structure rather than to run a real shop.

## Overview

The app models the core flow of an online store:

1. **Discover**: browse, search, filter, and sort products.
2. **Decide**: open a product to see its details.
3. **Collect**: add items to a cart that persists between visits.
4. **Buy**: sign in, enter delivery details, and place an order.
5. **Review**: look back at past orders.

Product data comes from a public fake REST API, so no backend setup is needed. Orders and payment are simulated and nothing is charged.

## Tech Stack

| Area | Tool |
|---|---|
| UI | React |
| Build tool | Vite |
| Routing | React Router |
| Server data and caching | TanStack Query |
| Global client state | Zustand |
| Forms and validation | React Hook Form, Zod |
| HTTP client | Axios |

## Getting Started

### Prerequisites

- A recent LTS version of [Node.js](https://nodejs.org/)
- npm (included with Node.js)

### Installation

```bash
git clone <your-repository-url>
cd <repository-folder>
npm install
```

### Run in development

```bash
npm run dev
```

Open the local URL printed in the terminal (usually `http://localhost:5173`).

### Build for production

```bash
npm run build
npm run preview
```

## Project Principles

- **Separation of concerns:** UI components, data-fetching code, and global state are kept in separate places.
- **Server state vs client state:** data from the API is managed by TanStack Query, while UI and cart state live in Zustand or local component state.
- **Validated input:** form data is checked with Zod schemas before it is used.
- **Resilient UI:** loading, empty, and error states are handled wherever data is fetched.

## Notes

- Because the API is a public demo service, its data and availability are outside this project's control.
- Orders are not stored on a real server.

## Contributing

This is a personal learning project, but suggestions and issues are welcome.
