# CartHub E-Commerce App

CartHub is a full-stack, production-ready MERN e-commerce application. It features a responsive and clean storefront, real-time product filtering, a persistent shopping cart, and a secure admin dashboard for inventory management.

## Tech Stack
- **Frontend**: React (Vite), React Router, Context API, Vanilla CSS.
- **Backend**: Node.js, Express, MongoDB (Mongoose), JWT Auth.
- **Deployment**: Vercel (Frontend) and Render (Backend).

## Features
- **Product Listing**: View products in a responsive grid with image carousels on hover.
- **Search & Filter**: Real-time filtering by category, price, and search term without page reloads.
- **Shopping Cart**: Add, remove, and adjust quantities. Cart state persists across reloads via `localStorage`. Checkout includes a smooth Lottie animation flow.
- **UX Polish**: Non-intrusive elegant `react-hot-toast` notifications used for cart errors and admin actions instead of blocking alerts.
- **Admin Dashboard**: Secure login (JWT) to create, edit, and delete products with a custom confirmation modal.
- **Clean Design**: A grounded, retail-appropriate UI using CSS variables and a custom theme.

## API Endpoints

### Products
- **GET** `/api/products` - Fetch all products
- **GET** `/api/products/categories` - Fetch distinct product categories
- **GET** `/api/products/:id` - Fetch single product
- **POST** `/api/products` - Create a product (Admin only)
- **PUT** `/api/products/:id` - Update a product (Admin only)
- **DELETE** `/api/products/:id` - Delete a product (Admin only)
- **POST** `/api/products/checkout` - Process cart checkout and deduct stock

#### Users (Auth)
- **POST** `/api/auth/login` - Authenticate admin & get token

## Code Quality & Testing
- **Validation**: All POST and PUT requests are protected by `express-validator` to ensure data integrity.
- **Testing**: The backend includes automated tests using `jest` and `supertest`. To run the test suite, use `npm test` inside the `server/` directory.

## Deployment

### Prerequisites
- Node.js (v16+)
- MongoDB (Local or Atlas)

### 1. Clone the repository
\`\`\`bash
git clone <your-repo-url>
cd carthub
\`\`\`

### 2. Backend Setup
\`\`\`bash
cd server
npm install
\`\`\`
- Create a `.env` file in the `server` directory (use `.env.example` as a template).
- Run the seed script to populate initial data and the admin user:
\`\`\`bash
node seed.js
\`\`\`
- Start the server:
\`\`\`bash
node server.js
\`\`\`

### 3. Frontend Setup
\`\`\`bash
cd client
npm install
\`\`\`
- Create a `.env` file in the `client` directory (use `.env.example` as a template).
- Start the Vite dev server:
\`\`\`bash
npm run dev
\`\`\`

## Admin Testing Credentials
The seed script generates a default admin user. You can use these credentials to access the dashboard at `/admin`.
- **Email**: `admin@carthub.com`
- **Password**: `admin123`

## Notable Implementations
The live search and multi-filtering logic leverages a custom debounce hook combined with dynamic URL parameters, ensuring real-time UI updates without triggering excessive API requests or full page reloads. Cart state management effectively synchronizes React Context with `localStorage` for a seamless guest checkout experience.

## Live Demo
- **Frontend (Vercel)**: `[Insert Vercel URL]`
- **Backend (Render)**: `[Insert Render URL]`
