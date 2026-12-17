# Personal Expense Tracker

A full-stack MERN application designed to help users manage their personal finances by tracking income and expenses through an interactive dashboard.

## Project Overview

The Personal Expense Tracker allows users to record, organize, update, and monitor their financial transactions. It provides a clear overview of income, expenses, and balance with visual charts and transaction filtering.

## Features

- Add, edit, and delete income and expense transactions.
- Categorize transactions.
- Select transaction dates.
- View total income, expenses, and available balance.
- Search transactions by title.
- Filter transactions by month and transaction type.
- Sort transactions.
- Visualize financial data using interactive charts.
- Store transaction records in MongoDB Atlas.
- Input validation and error handling.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| API Integration | Axios |
| Charts | Recharts |

## Project Structure

```text
Personal-Expense-Tracker/
├── client/
│   ├── public/
│   └── src/
│       ├── services/
│       ├── App.jsx
│       └── App.css
├── server/
│   ├── models/
│   │   └── Transaction.js
│   ├── routes/
│   │   └── transactionRoutes.js
│   └── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Application Architecture

1. React frontend collects and displays transaction information.
2. Axios sends API requests to the Express backend.
3. Express handles transaction operations through REST API routes.
4. Mongoose manages communication with MongoDB Atlas.
5. Transaction data is stored in MongoDB and retrieved for dashboard updates.

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/raimahalaxmi85-collab/Personal-Expense-Tracker.git
cd Personal-Expense-Tracker
```

### 2. Install dependencies

```bash
npm install
cd client
npm install
cd ../server
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Never upload your `.env` file or database credentials to GitHub.

### 4. Run the application

Start the backend:

```bash
cd server
npm run dev
```

Start the frontend in another terminal:

```bash
cd client
npm run dev
```

Open the local frontend URL displayed by Vite, usually `http://localhost:5173`.

## Learning Outcomes

This project demonstrates practical experience with MERN stack development, REST API integration, MongoDB database operations, React state management, CRUD functionality, data visualization, and application debugging.

## Author

Developed as a Personal Expense Tracker project.
