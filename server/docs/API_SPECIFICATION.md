# Finance Management System: API Specification

This document provides a technical overview of the RESTful API endpoints for the Finance Management System.

## 📌 Base Configuration

- **Base URL**: `http://localhost:5000/api`
- **Content-Type**: `application/json`
- **Authorization**: `Bearer <Access Token>`

---

## 🔐 Authentication Flow (`/auth`)

### 1. Register User

**POST** `/auth/register`

- **Request Body**:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "securepassword123",
    "role": "admin"
  }
  ```
- **Success Response (201)**:
  ```json
  {
    "success": true,
    "message": "User Registered Successfully"
  }
  ```

### 2. Login User

**POST** `/auth/login`

- **Request Body**:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "securepassword123"
  }
  ```
- **Success Response (200)**:
  ```json
  {
    "success": true,
    "data": {
      "user": {
        "_id": "67a1b...",
        "name": "John Doe",
        "email": "john@example.com",
        "role": "admin",
        "accessToken": "eyJh...",
        "refreshToken": "eyJo..."
      }
    },
    "message": "User logged in successfully"
  }
  ```

---

## 📊 Financial Records (`/records`)

### 1. Create Record

**POST** `/records/create-record`

- **Required Role**: `Admin`

- **Request Body**:
  ```json
  {
    "amount": 1500,
    "recordType": "income", // "income" or "expenditure"
    "category": "Salary",
    "date": "2026-04-05",
    "description": "Monthly paycheck"
  }
  ```

### 2. Get All Records (with Filtering)

**GET** `/records/get-all-records`

- **Query Parameters**:
  - `type`: `income` | `expenditure`
  - `category`: string (e.g. `Travel`)
  - `startDate`: `YYYY-MM-DD`
  - `endDate`: `YYYY-MM-DD`
  - `sortBy`: field name (e.g. `amount`)
  - `order`: `asc` | `desc` (Default: `desc`)

### 3. Update Record

**PATCH** `/records/update-record/:id`

- **Required Role**: `Admin`
- **Request Body**: Any subset of record fields.

---

## 👥 User Management (`/users`)

- **Required Role**: `Admin`

### 1. Toggle User Status

**PATCH** `/users/:id/toggle-status`

- **Description**: Switches user between `active` and `inactive`.
- **Response**:
  ```json
  {
    "success": true,
    "user": { "_id": "...", "status": "inactive" },
    "message": "User status changed to inactive"
  }
  ```

### 2. Update User Profile/Role

**PATCH** `/users/:id`

- **Request Body**:
  ```json
  {
    "role": "analyst",
    "name": "Updated Name"
  }
  ```

---

## 📈 Dashboard Analytics (`/dashboard`)

- **Required Roles**: `Admin`, `Analyst`

### 1. Summary

**GET** `/dashboard/summary`

- **Response**:
  ```json
  {
    "success": true,
    "summary": {
      "totalIncome": 5000,
      "totalExpense": 2000,
      "netBalance": 3000
    }
  }
  ```

### 2. Trends (Monthly)

**GET** `/dashboard/trends`

- **Response**:
  ```json
  {
    "success": true,
    "trends": [
      { "_id": "2026-03", "income": 4500, "expense": 1800 },
      { "_id": "2026-04", "income": 5000, "expense": 2000 }
    ]
  }
  ```

---

## ⚠️ Error Responses

Standardized error format for all failed requests:

```json
{
  "success": false,
  "message": "Detailed error message here"
}
```

### Common Status Codes:

- **400 Bad Request**: Missing required fields or validation failure.
- **401 Unauthorized**: Missing or invalid `Bearer` token.
- **403 Forbidden**: Authenticated user lacks the required role (RBAC).
- **404 Not Found**: Resource not found at the specified ID.
- **500 Internal Server Error**: Unexpected server failure.
