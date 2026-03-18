# 🛒 Danzflo Merch — Premium E-Commerce Experience

[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Redux](https://img.shields.io/badge/Redux-764ABC?style=for-the-badge&logo=redux&logoColor=white)](https://redux.js.org/)
[![Stripe](https://img.shields.io/badge/Stripe-626CD9?style=for-the-badge&logo=stripe&logoColor=white)](https://stripe.com/)

**Danzflo Merch** is a sophisticated, full-stack e-commerce solution designed for a modern shopping experience. Built with the **MERN (MongoDB, Express, React, Node)** stack, it features secure authentication, real-time cart management, and a robust payment gateway integration via Stripe.

---

## ✨ Key Features

-   **Seamless Authentication**: Secure user registration and login with JWT-based sessions.
-   **Dynamic Product Discovery**: Browse products with ease. Optimized with responsive layouts.
-   **Cart Management**: Sophisticated state management using Redux Toolkit for real-time updates.
-   **Secure Payments**: Integrated Stripe API for a safe and smooth checkout experience.
-   **Admin Dashboard**: (Coming Soon) Manage products, orders, and users with ease.
-   **Responsive Design**: A fully mobile-responsive interface styled with React-Bootstrap and custom premium CSS effects.

---

## 🚀 Tech Stack

### Frontend
-   **React 19** with **Vite** for ultra-fast builds.
-   **Redux Toolkit** for predictable state management.
-   **React-Bootstrap** & **Vanilla CSS** for premium styling.
-   **React Router Dom** for client-side navigation.

### Backend
-   **Node.js** & **Express** for a scalable API.
-   **MongoDB** & **Mongoose** for flexible data modeling.
-   **Bcrypt.js** for secure password hashing.
-   **JWT (JSON Web Tokens)** for stateless authentication.
-   **Stripe SDK** for financial operations.

---

## 🛠️ Project Structure

```text
Danzflo-Merch/
├── backend/          # Express API, Models, Controllers, Config
└── frontend/         # React Application, Redux Slices, UI Components
```

---

## 🔧 Getting Started

### Prerequisites

-   [Node.js](https://nodejs.org/) (v16 or higher)
-   [MongoDB](https://www.mongodb.com/) (Local or Atlas)
-   [Stripe Account](https://stripe.com/) for payment integration

### Installation

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/AG6589/Danzflo-Merch.git
    cd Danzflo-Merch
    ```

2.  **Setup Backend**
    ```bash
    cd backend
    npm install
    ```
    *Create a `.env` file in the `backend/` directory:*
    ```env
    PORT=5000
    MONGO_URI=your_mongodb_uri
    JWT_SECRET=your_secret_key
    STRIPE_SECRET_KEY=your_stripe_key
    ```

3.  **Setup Frontend**
    ```bash
    cd ../frontend
    npm install
    ```

### Running the Application

In the root directory, you can run both the frontend and backend concurrently:

```bash
npm run dev
```

---

## 📜 License

This project is licensed under the **ISC License**.

---

*Handcrafted with ❤️ by AG6589 and Antigravity.*
