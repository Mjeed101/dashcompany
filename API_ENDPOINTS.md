# API Endpoints Documentation

This document describes all the API endpoints your backend needs to implement.

## Configuration

Add your API base URL to `.env` file:
```
NEXT_PUBLIC_API_BASE_URL=https://your-api-url.com/api
```

## Authentication

All requests (except login) should include the Authorization header:
```
Authorization: Bearer YOUR_AUTH_TOKEN
```

---

## Dashboard APIs

### Get Dashboard Stats
**GET** `/dashboard/stats`

**Response:**
```json
{
  "totalCars": 24,
  "totalInvoices": 156,
  "balance": 42850,
  "totalTickets": 8
}
```

### Get Recent Invoices
**GET** `/dashboard/invoices?limit=20`

**Response:**
```json
[
  {
    "id": "1",
    "invoiceNumber": "INV-00001",
    "date": "2024-01-15",
    "amount": 1500,
    "description": "Service 1"
  }
]
```

---

## Cars APIs

### Get All Cars
**GET** `/cars`

**Response:**
```json
[
  {
    "id": "1",
    "company": "Toyota",
    "model": "Camry",
    "year": "2022",
    "mileage": "45000",
    "vin": "1HGBH41JXMN109186",
    "plateLetters": "ABC",
    "plateNumbers": "1234"
  }
]
```

### Get Car by ID
**GET** `/cars/:id`

**Response:**
```json
{
  "id": "1",
  "company": "Toyota",
  "model": "Camry",
  "year": "2022",
  "mileage": "45000",
  "vin": "1HGBH41JXMN109186",
  "plateLetters": "ABC",
  "plateNumbers": "1234"
}
```

### Create Car
**POST** `/cars`

**Request Body:**
```json
{
  "company": "Toyota",
  "model": "Camry",
  "year": "2022",
  "mileage": "45000",
  "vin": "1HGBH41JXMN109186",
  "plateLetters": "ABC",
  "plateNumbers": "1234"
}
```

**Response:**
```json
{
  "id": "1",
  "company": "Toyota",
  "model": "Camry",
  "year": "2022",
  "mileage": "45000",
  "vin": "1HGBH41JXMN109186",
  "plateLetters": "ABC",
  "plateNumbers": "1234"
}
```

### Update Car
**PUT** `/cars/:id`

**Request Body:**
```json
{
  "company": "Toyota",
  "model": "Camry",
  "year": "2023",
  "mileage": "50000",
  "vin": "1HGBH41JXMN109186",
  "plateLetters": "ABC",
  "plateNumbers": "1234"
}
```

**Response:**
```json
{
  "id": "1",
  "company": "Toyota",
  "model": "Camry",
  "year": "2023",
  "mileage": "50000",
  "vin": "1HGBH41JXMN109186",
  "plateLetters": "ABC",
  "plateNumbers": "1234"
}
```

### Delete Car
**DELETE** `/cars/:id`

**Response:**
```json
{
  "message": "Car deleted successfully"
}
```

---

## Invoices APIs

### Get All Invoices
**GET** `/invoices`

**Response:**
```json
[
  {
    "id": "1",
    "invoiceNumber": "INV-00001",
    "date": "2024-01-15",
    "amount": 1500,
    "description": "Service 1",
    "status": "paid"
  }
]
```

### Get Invoice by ID
**GET** `/invoices/:id`

### Create Invoice
**POST** `/invoices`

### Update Invoice
**PUT** `/invoices/:id`

### Delete Invoice
**DELETE** `/invoices/:id`

---

## Wallet APIs

### Get Balance
**GET** `/wallet/balance`

**Response:**
```json
{
  "balance": 42850
}
```

### Get Transactions
**GET** `/wallet/transactions`

**Response:**
```json
[
  {
    "id": "1",
    "description": "Payment received",
    "date": "2024-01-15",
    "amount": 1500,
    "type": "credit"
  },
  {
    "id": "2",
    "description": "Service charge",
    "date": "2024-01-14",
    "amount": 500,
    "type": "debit"
  }
]
```

### Add Transaction
**POST** `/wallet/transactions`

**Request Body:**
```json
{
  "description": "Payment received",
  "amount": 1500,
  "type": "credit"
}
```

---

## Support Tickets APIs

### Get All Tickets
**GET** `/support/tickets`

**Response:**
```json
[
  {
    "id": "1",
    "ticketNumber": "TKT-001",
    "problem": "Login issue",
    "description": "Cannot login to my account",
    "status": "open",
    "date": "2024-01-15"
  }
]
```

### Get Ticket by ID
**GET** `/support/tickets/:id`

### Create Ticket
**POST** `/support/tickets`

**Request Body:**
```json
{
  "problem": "Login issue",
  "description": "Cannot login to my account"
}
```

### Update Ticket
**PUT** `/support/tickets/:id`

**Request Body:**
```json
{
  "status": "closed"
}
```

### Delete Ticket
**DELETE** `/support/tickets/:id`

---

## Settings APIs

### Get Profile
**GET** `/settings/profile`

**Response:**
```json
{
  "email": "user@example.com",
  "phone": "+1234567890",
  "status": "Active",
  "memberSince": "2023-01-01",
  "lastSignIn": "2024-01-15T10:30:00Z"
}
```

### Update Profile
**PUT** `/settings/profile`

**Request Body:**
```json
{
  "email": "newemail@example.com",
  "phone": "+1234567890"
}
```

### Change Password
**POST** `/settings/change-password`

**Request Body:**
```json
{
  "currentPassword": "old_password",
  "newPassword": "new_password",
  "confirmPassword": "new_password"
}
```

---

## Error Responses

All endpoints should return appropriate HTTP status codes and error messages:

**400 Bad Request:**
```json
{
  "error": "Invalid request data",
  "message": "Validation error description"
}
```

**401 Unauthorized:**
```json
{
  "error": "Unauthorized",
  "message": "Invalid or expired token"
}
```

**404 Not Found:**
```json
{
  "error": "Not found",
  "message": "Resource not found"
}
```

**500 Internal Server Error:**
```json
{
  "error": "Internal server error",
  "message": "An unexpected error occurred"
}
```
