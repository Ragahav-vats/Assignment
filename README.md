
## Project Overview

This project is a Wallet Payout Management System built using Node.js, Express.js, MongoDB, and Mongoose. It manages sales, wallet balances, transactions, payouts, withdrawals, and recovery operations through REST APIs.

---

## Features

- Create User
- Get Users
- Create Sale
- Create Transaction
- Get Transaction History
- Get Wallet Balance
- Advance Payout (10%)
- Sale Reconciliation
- Withdrawal Management
- Recovery Management
- MongoDB Integration
- RESTful APIs
- Error Handling

---

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman

---

## Project Structure

backend/
│
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── services/
├── app.js
├── server.js
├── .env
├── package.json
└── README.md

---

## Models

- User
- Sale
- Transaction
- Payout
- Withdrawal

---

## API Endpoints

### User APIs

POST /api/users

GET /api/users

GET /api/users/:userId/balance

---

### Sale APIs

POST /api/sales

GET /api/sales

---

### Transaction APIs

POST /api/transactions

GET /api/transactions/:userId

---

### Payout APIs

POST /api/payouts/advance

POST /api/payouts/reconcile

---

### Withdrawal APIs

POST /api/withdrawals

---

### Recovery APIs

POST /api/recovery

---

## Installation

Clone the repository

```bash
git clone <repository-url>
```

Install dependencies

```bash
npm install
```

Create a .env file

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Run the server

```bash
npm start
```

or

```bash
npm run dev
```

---

## Business Workflow

1. User Registration
2. Sale Creation
3. Advance Payout (10%)
4. Wallet Update
5. Reconciliation (Approve/Reject)
6. Withdrawal Request
7. Recovery Process
8. Transaction History

---

## Testing

All APIs were tested using Postman.

---

## Future Improvements

- JWT Authentication
- Role Based Access
- Email Notifications
- Dashboard Analytics
- Unit Testing

---

## Author

**Raghav Mishra**

Backend Developer