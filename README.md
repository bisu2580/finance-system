# Finance Management System API

A robust, production-ready MERN backend for managing financial records, user roles, and business intelligence analytics. This system features a powerful Role-Based Access Control (RBAC) mechanism to ensure secure and managed data visibility.

---

## 🚀 Features

- **Authentication & Security**: JWT-based authentication with Access and Refresh token logic.
- **Role-Based Access Control (RBAC)**: Secure access tailored to three distinct roles: `Admin`, `Analyst`, and `Viewer`.
- **Financial Record Management**: Full CRUD operations for financial records with validation.
- **Dashboard Analytics**: Real-time insights including monthly trends, category breakdowns, and performance summaries.
- **User Management**: Admin-exclusive tools to manage user roles, statuses (active/inactive), and account lifecycle.

---

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (via Mongoose ODM)
- **Security**: JWT (jsonwebtoken), bcrypt (password hashing)
- **Environment**: dotenv, nodemon (development)

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v16.x or higher)
- [MongoDB](https://www.mongodb.com/) (Local instance or MongoDB Atlas)
- npm or yarn

---

## ⚙️ Installation & Setup

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd finance-system
   ```

2. **Setup the server:**

   ```bash
   cd server
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the `server/` directory and populate it with the following:

   ```env
   MONGO_URI=your_mongodb_connection_string
   ACCESS_TOKEN_SECRET=your_access_token_secret
   REFRESH_TOKEN_SECRET=your_refresh_token_secret
   ACCESS_TOKEN_EXPIRES_IN=12h
   REFRESH_TOKEN_EXPIRES_IN=7d
   ```

4. **Start the application:**
   - **Development**: `npm run dev`
   - **Production**: `npm start`

---

## 🛡️ Role-Based Access Control (RBAC)

| Role        | Permissions                                                                                            |
| :---------- | :----------------------------------------------------------------------------------------------------- |
| **Admin**   | Full access. Can manage users, adjust roles, CRUD records, and view all analytics.                     |
| **Analyst** | Can view all records and dashboard analytics. Cannot manage users or perform administrative deletions. |
| **Viewer**  | View-only access to records. Cannot access the analytical dashboard or modify any data.                |

---

## 🔌 API Documentation

### Authentication (`/api/auth`)

| Method | Endpoint    | Description                   | Roles         |
| :----- | :---------- | :---------------------------- | :------------ |
| POST   | `/register` | Register a new user           | Public        |
| POST   | `/login`    | Authenticate & receive tokens | Public        |
| POST   | `/logout`   | Invalidate refresh token      | Authenticated |
| GET    | `/get-user` | Get current user's profile    | Authenticated |

### Records (`/api/records`)

| Method | Endpoint             | Description                | Roles                  |
| :----- | :------------------- | :------------------------- | :--------------------- |
| POST   | `/create-record`     | Create new financial entry | Admin                  |
| GET    | `/get-all-records`   | Fetch all records          | Admin, Analyst, Viewer |
| GET    | `/get-records/:id`   | Get specific record detail | Admin, Analyst, Viewer |
| PATCH  | `/update-record/:id` | Update existing record     | Admin                  |
| DELETE | `/delete-record/:id` | Remove a record            | Admin                  |

### Users (`/api/users`) - **Admin Only**

| Method | Endpoint             | Description                   |
| :----- | :------------------- | :---------------------------- |
| GET    | `/`                  | Fetch all system users        |
| GET    | `/:id`               | Get single user details       |
| PATCH  | `/:id`               | Update user role/profile      |
| PATCH  | `/:id/toggle-status` | Toggle active/inactive status |
| DELETE | `/:id`               | Delete user account           |

### Dashboard (`/api/dashboard`) - **Admin & Analyst Only**

| Method | Endpoint              | Description                               |
| :----- | :-------------------- | :---------------------------------------- |
| GET    | `/summary`            | Get financial totals (Income vs Expenses) |
| GET    | `/trends`             | Get monthly growth trends                 |
| GET    | `/category-breakdown` | Get distribution by category              |
| GET    | `/recent`             | Fetch latest financial activities         |

---

## 📂 Project Structure

```text
/server
├── config/             # Database connection setup
├── controllers/        # Business logic for each resource
├── middleware/         # Auth, Role, and Error handling
├── models/             # Mongoose schemas (User, Record)
├── routes/             # API endpoint definitions
├── services/           # Utility services (Token generation)
├── server.js           # Entry point
└── .env                # Environment secrets (not tracked)
```

---

## 📄 License

This project is licensed under the **MIT License**.

**Author**: Biswajit Sahoo
