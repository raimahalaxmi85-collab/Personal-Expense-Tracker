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
Screenshots and Demonstration



AI Development Experience – Code0

I used the Code0 VS Code extension as an AI-assisted development and code-review tool during this project.

Code0 helped me review implementation quality, identify potential issues, understand edge cases, and explore improvements.

Specific Tasks Performed Using Code0

1. Express API Review: Reviewed transaction routes, input validation, HTTP status codes, and error handling.
2. MongoDB Schema Review: Examined the Mongoose transaction model, required fields, data types, validation rules, and timestamps.
3. React Frontend Review: Reviewed React component structure, state management, derived values, and frontend error handling.
4. Runtime and Edge Case Analysis: Examined database connection handling, malformed requests, invalid transaction IDs, date filtering, and chart edge cases.

Code0 was used for reviewing and analyzing the code. Its suggestions were considered during development and review.

Testing

The application was manually tested for:

- Creating transactions.
- Retrieving transactions from MongoDB.
- Updating existing transactions.
- Deleting transactions.
- Filtering and searching transactions.
- Dashboard calculations and chart display.
- Validation and error handling.

## Author

Developed as a Personal Expense Tracker project.
