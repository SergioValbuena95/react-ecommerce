# React Practice Project — Development Roadmap

## Project vision

Build a modern e-commerce storefront and administration dashboard using **React** and **DummyJSON**. The project is intended to provide practical experience with React fundamentals and professional frontend development practices.

**Primary API:** https://dummyjson.com/  
**Official API documentation:** https://dummyjson.com/docs

The application will have two main experiences:

1. **Storefront:** Browse and search products, explore categories, view product details, and manage a shopping cart.
2. **Admin dashboard:** Authenticate and manage products, users, posts, and other resources.

> DummyJSON is a mock API. Its simulated POST, PUT/PATCH, and DELETE operations return responses but do not permanently change the server's data. Plan local persistence or UI state accordingly.

---

## 1. API resources to explore

| Resource | Potential application features |
|---|---|
| Products | Catalog, search, categories, filters, sorting, pagination, product details, CRUD |
| Carts | Cart listing, quantities, totals, checkout simulation |
| Users | User directory, profiles, search, user details |
| Authentication | Login, access/refresh tokens, current user, protected routes |
| Posts | Blog listing, search, tags, post details |
| Comments | Post discussions and comment management |
| Recipes | Recipe discovery, search, tags, cuisine and meal types |
| Todos | Task list, completion, filtering and task management |
| Quotes | Random quote and quote collections |
| Image utility | Placeholder images with configurable dimensions and text |

Useful documentation sections:

- [Products](https://dummyjson.com/docs/products)
- [Carts](https://dummyjson.com/docs/carts)
- [Users](https://dummyjson.com/docs/users)
- [Authentication](https://dummyjson.com/docs/auth)
- [Posts](https://dummyjson.com/docs/posts)
- [Comments](https://dummyjson.com/docs/comments)
- [Recipes](https://dummyjson.com/docs/recipes)
- [Todos](https://dummyjson.com/docs/todos)
- [Quotes](https://dummyjson.com/docs/quotes)

---

## 2. Proposed pages and routes

### Public storefront

| Page | Route | Main features |
|---|---|---|
| Home | `/` | Hero, featured products, categories, best-rated products, promotions |
| Products | `/products` | Product grid, search, category and price filters, sorting, pagination |
| Product details | `/products/:id` | Gallery, description, price, discount, rating, stock, quantity, add to cart, related products |
| Shopping cart | `/cart` | Cart items, quantity updates, removal, subtotal, discounts, checkout simulation |
| Recipes | `/recipes` | Recipe cards, search, cuisine and meal-type filters, cooking time and difficulty |
| Blog | `/blog` | Post listing, search, tags, post details and comments |

### Admin dashboard

| Page | Route | Main features |
|---|---|---|
| Dashboard | `/admin` | KPIs, charts and summary statistics |
| Products | `/admin/products` | Product table, search and filters |
| Create product | `/admin/products/new` | Validated product form |
| Edit product | `/admin/products/:id/edit` | Product editing form |
| Users | `/admin/users` | User directory and management |
| User details | `/admin/users/:id` | User profile and related information |
| Posts | `/admin/posts` | Content management |
| Todos | `/admin/todos` | Task management |
| Profile | `/admin/profile` | Authenticated user's information |

### Authentication and fallback pages

| Page | Route | Main features |
|---|---|---|
| Login | `/login` | Authenticate with DummyJSON |
| Unauthorized | `/unauthorized` | Access restriction message |
| Not found | `*` | Custom 404 page |

Authentication endpoint: `POST https://dummyjson.com/auth/login`. Use the example credentials from the official documentation for development practice; do not treat example credentials as production secrets.

---

## 3. Reusable component inventory

### Layout components

- `MainLayout`
- `AdminLayout`
- `AuthLayout`
- `Header`
- `Footer`
- `Sidebar`
- `MobileNavigation`
- `Breadcrumbs`

### Product components

- `ProductCard`
- `ProductGrid`
- `ProductList`
- `ProductGallery`
- `ProductPrice`
- `ProductRating`
- `ProductBadge`
- `ProductFilters`
- `ProductSearch`
- `CategorySelector`
- `QuantitySelector`
- `AddToCartButton`

### Form components

- `Input`
- `Select`
- `Textarea`
- `Checkbox`
- `RadioGroup`
- `FormField`
- `FormError`
- `SubmitButton`
- `ImageUploader` (frontend simulation)

Use **React Hook Form** for form state and validation.

### Data and feedback components

- `LoadingSpinner`
- `SkeletonLoader`
- `ErrorMessage`
- `EmptyState`
- `ConfirmationModal`
- `Toast`
- `Pagination`
- `SearchInput`
- `DataTable`
- `StatCard`
- `ChartCard`
- `Dropdown`
- `Modal`

**Component principle:** Components should primarily present data received through props. API communication belongs in service modules and data-fetching hooks, not inside every visual component.

---

## 4. Additional portfolio features

Prioritize these after the core storefront and admin workflows are working.

| Feature | Description | Concepts practiced |
|---|---|---|
| Wishlist | Favorite products and persist the list locally | State, persistence |
| Product comparison | Compare price, rating and specifications | Derived state, data transformation |
| Analytics dashboard | Visualize products, categories, ratings and user statistics | Data transformation, charts |
| Global search | Search products, users, recipes and posts in one interface | Debouncing, multiple API requests |
| Dark mode | Theme provider and saved preference | Context API, persistence |
| Checkout simulation | Multi-step checkout with shipping details and order confirmation | React Hook Form, state management |
| Recently viewed | Keep a history of viewed products | State, persistence |
| Recently searched | Remember recent search terms | State, persistence |
| Inventory indicators | Display stock status | Conditional rendering |
| Infinite scrolling | Offer an alternative to pagination | Effects, incremental fetching |
| Optimistic updates | Update the UI before a simulated mutation completes | Async state, error handling |

---

## 5. Recommended technology stack

| Technology | Responsibility |
|---|---|
| React | UI and component architecture |
| Vite | Development environment and build |
| JavaScript | Application logic |
| Tailwind CSS | Styling and responsive design |
| React Router DOM | Navigation and routing |
| React Hook Form | Form management and validation |
| React Paginate | Pagination UI |
| Fetch API | HTTP requests |
| Context API | Shared application state |
| LocalStorage | Cart, wishlist and theme persistence |
| Recharts (optional) | Dashboard analytics |
| TanStack Query (later/optional) | Server-state caching, refetching and mutations |

Follow the official documentation when implementing each library:

- [React](https://react.dev/learn)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [React Router](https://reactrouter.com/)
- [React Hook Form](https://react-hook-form.com/)
- [DummyJSON](https://dummyjson.com/docs)

---

## 6. Suggested source architecture

Adapt this proposal to the project's existing folder structure rather than replacing it unnecessarily.

```text
src/
├── assets/       # Images, icons and static assets
├── components/   # Reusable UI components
├── layouts/      # MainLayout, AdminLayout, AuthLayout
├── pages/        # Application pages and views
├── routes/       # Route definitions and protected routes
├── services/     # API requests and endpoint functions
├── hooks/        # Custom React hooks
├── context/      # Shared application state
├── utils/        # Formatting, calculations and helpers
├── constants/    # Application constants and configuration
└── styles/       # Global styles
```

### Responsibility boundaries

- **Pages:** Compose the view and coordinate page-level behavior.
- **Components:** Render reusable UI and receive data through props.
- **Hooks:** Encapsulate reusable React behavior and data-fetching logic.
- **Services:** Communicate with DummyJSON and centralize HTTP concerns.
- **Context:** Share state that genuinely needs to be global.
- **Utils:** Hold pure helper functions and calculations.

Example data flow:

```text
ProductsPage
    |
    ├── useProducts()
    |       |
    |       └── productService.js
    |               |
    |               └── DummyJSON API
    |
    ├── ProductFilters
    ├── ProductGrid
    |       |
    |       └── ProductCard
    |
    └── Pagination
```

---

## 7. Development phases

### Phase 1 — Project foundation

- [ ] Review the existing folder structure.
- [ ] Configure React Router.
- [ ] Create application layouts.
- [ ] Configure Tailwind CSS.
- [ ] Establish the API service layer.
- [ ] Create reusable loading and error components.

**Practice:** JSX, components, props, routing and project architecture.

### Phase 2 — Products module

- [ ] Fetch and display products.
- [ ] Build reusable product cards.
- [ ] Search products.
- [ ] Filter by category.
- [ ] Implement sorting.
- [ ] Implement pagination.
- [ ] Build product details.

**Practice:** `useState`, `useEffect`, `useMemo`, custom hooks and Fetch API.

### Phase 3 — Shopping cart

- [ ] Add products to the cart.
- [ ] Remove products.
- [ ] Update quantities.
- [ ] Calculate totals.
- [ ] Persist the cart using LocalStorage.

**Practice:** Context API, `useReducer` and derived state.

### Phase 4 — Authentication

- [ ] Implement login.
- [ ] Store authentication tokens appropriately for this practice application.
- [ ] Restore the session.
- [ ] Implement protected routes.
- [ ] Implement logout.

**Practice:** Context API, effects, conditional rendering and routing.

### Phase 5 — Admin CRUD

- [ ] Build product management.
- [ ] Create a validated product form.
- [ ] Edit products.
- [ ] Delete products.
- [ ] Build user management.

**Practice:** React Hook Form, validation, mutations and reusable forms.

> Remember that DummyJSON mutations are simulated. If the UI needs to retain created or edited data after a refresh, implement a separate local persistence strategy.

### Phase 6 — Additional modules

- [ ] Blog.
- [ ] Comments.
- [ ] Recipes.
- [ ] Todos.
- [ ] User profiles.

**Practice:** Nested routes, reusable hooks and API relationships.

### Phase 7 — Advanced features

- [ ] Wishlist.
- [ ] Product comparison.
- [ ] Analytics dashboard.
- [ ] Dark mode.
- [ ] Global search.
- [ ] Optimistic updates.

**Practice:** Advanced state management, performance and data transformation.

### Phase 8 — Professional finishing

- [ ] Responsive improvements.
- [ ] Error boundaries.
- [ ] Accessibility review.
- [ ] Unit and integration tests.
- [ ] Production build.
- [ ] Deployment.

**Practice:** Testing, maintainability, performance and deployment.

---

## 8. Important DummyJSON endpoints

Base URL:

```js
const API_URL = "https://dummyjson.com";
```

| Feature | Endpoint |
|---|---|
| All products | `/products` |
| Single product | `/products/1` |
| Search products | `/products/search?q=phone` |
| Product categories | `/products/categories` |
| Products by category | `/products/category/smartphones` |
| All users | `/users` |
| Single user | `/users/1` |
| Login | `/auth/login` |
| Current user | `/auth/me` |
| All carts | `/carts` |
| All posts | `/posts` |
| Search posts | `/posts/search?q=love` |
| Post comments | `/posts/1/comments` |
| All recipes | `/recipes` |
| Search recipes | `/recipes/search?q=pizza` |
| All todos | `/todos` |
| Random quote | `/quotes/random` |

Explore the official documentation for query parameters such as `limit`, `skip`, `sortBy`, `order` and `select` before implementing each feature.

---

## 9. Development principles and acceptance criteria

Use these principles throughout the project:

1. **Understand before implementing:** Identify the problem and React concepts before writing code.
2. **Reuse intentionally:** Extract components when they represent reusable UI or behavior, not just to create more files.
3. **Separate responsibilities:** Keep API requests out of presentation components.
4. **Handle every request state:** Include loading, success, error and empty states where appropriate.
5. **Keep state close to where it is used:** Use global state only when multiple parts of the application need it.
6. **Validate forms:** Provide useful validation and error feedback.
7. **Design responsively:** Support mobile, tablet and desktop.
8. **Use official documentation:** Prefer official React, Tailwind CSS, React Router, React Hook Form and DummyJSON documentation.
9. **Review code incrementally:** Discuss trade-offs, potential bugs and improvements after each module.
10. **Test important behavior:** Verify API handling, forms, routing and core user interactions.

---

## 10. First implementation milestone

Start with **Phase 1 — Project foundation**.

Before making structural changes:

1. Review the existing project and `src` folder structure.
2. Identify the installed dependencies and current configuration.
3. Map the proposed architecture onto the existing structure.
4. Configure routing and the initial layouts.
5. Establish the DummyJSON API service layer.
6. Build the first shared UI states.

**Definition of done:** The application runs, its initial routes render correctly, the layouts are reusable, and a page can retrieve DummyJSON data through the service layer.

---

## Project reference links

- [DummyJSON official documentation](https://dummyjson.com/docs)
- [React official documentation](https://react.dev/learn)
- [Tailwind CSS official documentation](https://tailwindcss.com/docs)
- [React Router documentation](https://reactrouter.com/)
- [React Hook Form documentation](https://react-hook-form.com/)
