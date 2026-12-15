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
- **Used in:** `src/pages/ProductsPage.jsx`, `src/hooks/useDebounce.js`

### 6. URL state
The catalog stores search, category, sort and page in the URL. A shared link opens the same results. Changing a filter removes the page parameter to return to page one. See `src/hooks/useCatalogParams.js`.

### 7. Derived data
When both search and category are active, TanStack Query caches all matches for the search. Its `select` function filters by category before slicing the current page. This keeps the total accurate and avoids another request when switching pages. See `src/hooks/useProducts.js`.

### 8. Context API (`createContext` and `useContext`)
- **Description:** Shares data (like the global search query) across many components without having to pass props down manually through every level.
- **Used in:** `src/context/SearchContext.jsx`, `src/App.jsx`, `src/components/Navbar.jsx`, `src/pages/ProductsPage.jsx`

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
