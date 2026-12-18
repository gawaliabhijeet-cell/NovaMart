<div align="center">

<img src="frontend/public/novamart_logo.svg" alt="Novamart logo" width="90" />

# Novamart

**A full-stack MERN e-commerce platform with secure authentication, an admin dashboard, Razorpay payments and email notifications.**

![React](https://img.shields.io/badge/React-Vite-61DAFB?logo=react&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-06B6D4?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-ISC-blue)

</div>

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Seeding the Database](#seeding-the-database)
- [Available Scripts](#available-scripts)
- [API Reference](#api-reference)
- [Payments and Emails](#payments-and-emails)
- [Screenshots](#screenshots)
- [Roadmap](#roadmap)
- [Author](#author)
- [License](#license)

---

## Overview

Novamart is a complete online shopping application. Customers can browse products, manage a cart, pay through Razorpay and receive an order confirmation email. Admins can manage products, orders and users from a protected dashboard.

The project is built as a portfolio and learning project. It follows a clean separation between a REST API (Express and MongoDB) and a single-page frontend (React and Vite).

## Features

**Customer**
- Register and log in with JWT authentication
- Browse and search products with a responsive grid
- Product detail pages with stock indicators (low stock and out of stock)
- Shopping cart with quantity controls, powered by Redux Toolkit
- Checkout with shipping address and Razorpay payment (test mode)
- Order confirmation email after a successful order

**Admin**
- Role-based access control (admin-only routes)
- Add, edit and delete products with image upload (Multer and Cloudinary)
- View and manage orders and users from the admin dashboard

**UI and Experience**
- Tailwind CSS design system with a consistent navy and gold theme
- Smooth animations with Framer Motion
- Fully responsive layout, including a mobile navigation menu

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, React Router, Redux Toolkit, Context API, Tailwind CSS, Framer Motion |
| Backend | Node.js, Express |
| Database | MongoDB Atlas, Mongoose |
| Auth | JSON Web Tokens, bcrypt |
| Payments | Razorpay |
| File storage | Multer, Cloudinary |
| Email | Nodemailer, Mailtrap (development) |
| Tooling | Nodemon, Concurrently, ESLint |

## Project Structure

```
Novamart/
├── backend/
│   ├── config/          # Database connection
│   ├── controller/      # Route handlers (auth, products, orders, payment)
│   ├── middleware/      # Auth and admin checks
│   ├── model/           # Mongoose schemas (User, Product, Order)
│   ├── routes/          # Express routers
│   ├── uploads/         # Local product images used by the seed script
│   ├── utils/           # Helpers such as sendEmail
│   ├── index.js         # Server entry point
│   └── seed.js          # Sample data script
├── frontend/
│   ├── public/          # Static assets
│   └── src/
│       ├── admin/       # Admin dashboard pages
│       ├── components/  # Reusable UI (Navbar, Footer, ProductCard)
│       ├── context/     # AuthContext
│       ├── pages/       # Shop, Cart, Checkout, About, and more
│       └── redux/       # Store and cart slice
└── package.json         # Root scripts to run both apps
```

## Getting Started

### Prerequisites

- Node.js 18 or later
- A [MongoDB Atlas](https://www.mongodb.com/atlas) cluster
- A [Cloudinary](https://cloudinary.com) account (product image uploads)
- A [Razorpay](https://razorpay.com) account in Test Mode
- A [Mailtrap](https://mailtrap.io) inbox (email testing)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/gawaliabhijeet-cell/NovaMart.git
cd NovaMart

# 2. Install dependencies for the root, backend and frontend
npm run install-all

# 3. Create the environment files (see the next section)

# 4. Load sample data (optional, recommended)
npm run seed

# 5. Start the backend and frontend together
npm run dev
```



## Environment Variables

Create `backend/.env`:

```dotenv
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>/Novamart?retryWrites=true&w=majority
JWT_SECRET=replace_with_a_long_random_string

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Mailtrap (SMTP)
MAILTRAP_HOST=sandbox.smtp.mailtrap.io
MAILTRAP_PORT=2525
MAILTRAP_USER=your_mailtrap_user
MAILTRAP_PASS=your_mailtrap_password
EMAIL_FROM="Novamart <no-reply@novamart.com>"

# Razorpay (use test keys)
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your_key_secret
```

Create `frontend/.env`:

```dotenv
VITE_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx
```

> **Security:** never commit `.env` files. Only the Razorpay **Key ID** belongs in the frontend. The Key Secret, JWT secret and database credentials stay on the server.

## Seeding the Database

The seed script clears the database and inserts sample users, products and orders. Product images are read from `backend/uploads`.

```bash
npm run seed
```

> **Warning:** this deletes all existing users, products and orders. Use it on a development database only.

Demo accounts created by the script:

| Role | Email | Password |
|---|---|---|
| Admin | `admin@novamart.com` | `Admin@123` |
| Customer | `abhijeet@example.com` | `User@123` |

## Available Scripts

Run from the project root:

| Command | Description |
|---|---|
| `npm run install-all` | Installs dependencies in root, backend and frontend |
| `npm run dev` | Runs backend and frontend together |
| `npm run start:backend` | Runs only the backend (Nodemon) |
| `npm run start:frontend` | Runs only the frontend (Vite) |
| `npm run seed` | Loads sample data into the database |
| `npm run build` | Builds the frontend for production |
| `npm start` | Starts the backend in production mode |


## Payments and Emails

- **Razorpay** runs in **Test Mode**, so no real money is charged. The server verifies every payment signature with HMAC SHA-256 before saving an order.
- **Mailtrap** captures all outgoing emails in a safe inbox during development. For production, replace the SMTP values with a real provider. No code changes are needed.
- The development "bypass payment" option in the checkout page exists for local testing only. Remove it before deploying.

## Screenshots

> Add screenshots to a `docs/screenshots` folder and update the paths below.

| Shop | Cart |
|---|---|
| ![Shop](docs/screenshots/shop.png) | ![Cart](docs/screenshots/cart.png) |

| Checkout | Admin Dashboard |
|---|---|
| ![Checkout](docs/screenshots/checkout.png) | ![Admin](docs/screenshots/admin.png) |

## Roadmap

- [ ] Order history page for customers
- [ ] Product reviews and ratings
- [ ] Wishlist
- [ ] Category filters and sorting
- [ ] Razorpay webhooks for payment status
- [ ] Deployment with CI/CD

## Author

**Abhijeet Gawali**

- GitHub: [@gawaliabhijeet-cell](https://github.com/gawaliabhijeet-cell)

## License

This project is licensed under the ISC License.