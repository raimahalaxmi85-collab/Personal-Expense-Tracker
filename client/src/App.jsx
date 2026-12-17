
import { useState, useEffect } from 'react'
import API from './services/api'
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts'
import './App.css'

function getTodayDate() {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const COLORS = [
  '#6366f1',
  '#06b6d4',
  '#f59e0b',
  '#ef4444',
  '#10b981',
  '#8b5cf6',
  '#ec4899'
]

function App() {
  const [transactions, setTransactions] = useState([])
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Food')
  const [amount, setAmount] = useState('')
  const [type, setType] = useState('Expense')
  const [date, setDate] = useState(getTodayDate())

  const [editingId, setEditingId] = useState(null)
  const [selectedMonth, setSelectedMonth] = useState('all')

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const [error, setError] = useState('')
  const [formMessage, setFormMessage] = useState('')
  const [formError, setFormError] = useState('')

  // Search, sorting and filtering
  const [searchTerm, setSearchTerm] = useState('')
  const [sortOrder, setSortOrder] = useState('newest')
  const [typeFilter, setTypeFilter] = useState('all')

  // Fetch transactions from MongoDB
  useEffect(() => {
    fetchTransactions()
  }, [])

  async function fetchTransactions() {
    try {
      const response = await API.get('/transactions')
      setTransactions(response.data)
      setError('')
    } catch (error) {
      setError('Unable to load transactions. Please check the backend.')
    } finally {
      setLoading(false)
    }
  }

  // Filter transactions by selected month
  const monthFilteredTransactions = transactions.filter(item => {
    if (selectedMonth === 'all') return true
    return String(item.date).slice(0, 7) === selectedMonth
  })

  // Calculate income
  const income = monthFilteredTransactions
    .filter(item => item.type === 'Income')
    .reduce((total, item) => total + Number(item.amount), 0)

  // Calculate expenses
  const expenses = monthFilteredTransactions
    .filter(item => item.type === 'Expense')
    .reduce((total, item) => total + Number(item.amount), 0)

  // Calculate balance
  const balance = income - expenses

  // Prepare expense category chart data
  const categoryData = Object.values(
    monthFilteredTransactions
      .filter(item => item.type === 'Expense')
      .reduce((result, item) => {
        if (!result[item.category]) {
          result[item.category] = {
            name: item.category,
            amount: 0
          }
        }

        result[item.category].amount += Number(item.amount)
        return result
      }, {})
  )

  // Highest spending category
  const highestSpendingCategory = [...categoryData]
    .sort((a, b) => b.amount - a.amount)[0]

  const highestCategoryName = highestSpendingCategory
    ? highestSpendingCategory.name
    : 'No expenses'

  const highestCategoryAmount = highestSpendingCategory
    ? highestSpendingCategory.amount
    : 0

  // Additional financial insights
  const totalTransactions = monthFilteredTransactions.length

  const averageExpense = monthFilteredTransactions.filter(
    item => item.type === 'Expense'
  ).length > 0
    ? expenses / monthFilteredTransactions.filter(
        item => item.type === 'Expense'
      ).length
    : 0

  // Income and expense comparison chart
  const comparisonData = [
    { name: 'Income', amount: income },
    { name: 'Expenses', amount: expenses }
  ]

  // Apply type filter, search and sorting
  const filteredTransactions = [...monthFilteredTransactions]
    .filter(item => {
      if (typeFilter === 'all') return true
      return item.type === typeFilter
    })
    .filter(item => {
      const search = searchTerm.toLowerCase().trim()

      return (
        item.title.toLowerCase().includes(search) ||
        item.category.toLowerCase().includes(search) ||
        item.type.toLowerCase().includes(search)
      )
    })
    .sort((a, b) => {
      if (sortOrder === 'newest') {
        return new Date(b.date) - new Date(a.date)
      }

      if (sortOrder === 'oldest') {
        return new Date(a.date) - new Date(b.date)
      }

      if (sortOrder === 'highest') {
        return Number(b.amount) - Number(a.amount)
      }

      if (sortOrder === 'lowest') {
        return Number(a.amount) - Number(b.amount)
      }

      return 0
    })

  // Reset form
  function resetForm() {
    setTitle('')
    setAmount('')
    setCategory('Food')
    setType('Expense')
    setDate(getTodayDate())
    setEditingId(null)
    setFormError('')
    setFormMessage('')
  }

  // Add or update transaction
  async function addTransaction(event) {
    event.preventDefault()

    setFormError('')
    setFormMessage('')

    const cleanTitle = title.trim()
    const numericAmount = Number(amount)

    if (!cleanTitle) {
      setFormError('Please enter a transaction title.')
      return
    }

    if (cleanTitle.length > 60) {
      setFormError('Title cannot exceed 60 characters.')
      return
    }

    if (
      amount.trim() === '' ||
      !Number.isFinite(numericAmount) ||
      numericAmount <= 0
    ) {
      setFormError('Please enter a valid amount greater than zero.')
      return
    }

    if (!date) {
      setFormError('Please select a transaction date.')
      return
    }

    if (!category || !type) {
      setFormError('Please select a category and transaction type.')
      return
    }

    const transactionData = {
      title: cleanTitle,
      category,
      amount: numericAmount,
      type,
      date
    }

    setSaving(true)

    try {
      if (editingId) {
        const response = await API.put(
          `/transactions/${editingId}`,
          transactionData
        )

        setTransactions(previous =>
          previous.map(item =>
            item._id === editingId ? response.data : item
          )
        )

        resetForm()
        setFormMessage('Transaction updated successfully!')
      } else {
        const response = await API.post(
          '/transactions',
          transactionData
        )

        setTransactions(previous => [...previous, response.data])

        resetForm()
        setFormMessage('Transaction added successfully!')
      }

      setError('')
    } catch (error) {
      setFormError(
        error.response?.data?.message ||
        'Unable to save transaction. Please try again.'
      )
    } finally {
      setSaving(false)
    }
  }

  // Edit transaction
  function editTransaction(item) {
    setEditingId(item._id)
    setTitle(item.title)
    setCategory(item.category)
    setAmount(item.amount.toString())
    setType(item.type)
    setDate(new Date(item.date).toISOString().split('T')[0])

    setFormError('')
    setFormMessage('')

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Delete transaction
  async function deleteTransaction(id) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this transaction?'
    )

    if (!confirmed) return

    try {
      await API.delete(`/transactions/${id}`)

      setTransactions(previous =>
        previous.filter(item => item._id !== id)
      )

      if (editingId === id) resetForm()

      setFormMessage('Transaction deleted successfully!')
      setFormError('')
    } catch (error) {
      setFormError('Failed to delete transaction. Please try again.')
    }
  }

  return (
    <div className="app">

      {/* Header */}
      <header className="header">
        <h1>Personal Expense Tracker</h1>
        <p>Manage your money wisely.</p>
      </header>

      <main className="container">

        <h2>Dashboard</h2>

        {/* Month Filter */}
        <section className="transactions">
          <label htmlFor="month-filter">
            Filter Transactions by Month
          </label>

          <select
            id="month-filter"
            value={selectedMonth}
            onChange={event => setSelectedMonth(event.target.value)}
          >
            <option value="all">All Transactions</option>

            {Array.from(
              new Set(
                transactions.map(item =>
                  String(item.date).slice(0, 7)
                )
              )
            ).sort().reverse().map(month => (
              <option key={month} value={month}>
                {new Date(`${month}-02T00:00:00`).toLocaleDateString(
                  'en-IN',
                  { month: 'long', year: 'numeric' }
                )}
              </option>
            ))}
          </select>
        </section>

        {/* Summary Cards */}
        <section className="summary">

          <div className="card">
            <p>Total Balance</p>
            <h2>₹{balance.toLocaleString('en-IN')}</h2>
          </div>

          <div className="card">
            <p>Total Income</p>
            <h2>₹{income.toLocaleString('en-IN')}</h2>
          </div>

          <div className="card">
            <p>Total Expenses</p>
            <h2>₹{expenses.toLocaleString('en-IN')}</h2>
          </div>

          <div className="card">
            <p>Highest Spending Category</p>
            <h2>{highestCategoryName}</h2>
            <small>
              ₹{highestCategoryAmount.toLocaleString('en-IN')}
            </small>
          </div>

          <div className="card">
            <p>Total Transactions</p>
            <h2>{totalTransactions}</h2>
          </div>

          <div className="card">
            <p>Average Expense</p>
            <h2>₹{averageExpense.toLocaleString('en-IN', {
              maximumFractionDigits: 2
            })}</h2>
          </div>

        </section>

        {/* Charts */}
        <section className="charts">

          <div className="chart-card">
            <h2>Expenses by Category</h2>

            {categoryData.length === 0 ? (
              <p>No expense data available for this period.</p>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    dataKey="amount"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={95}
                    label
                  >
                    {categoryData.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>

                  <Tooltip
                    formatter={value =>
                      `₹${value.toLocaleString('en-IN')}`
                    }
                  />

                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>

          <div className="chart-card">
            <h2>Income vs Expenses</h2>

            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={comparisonData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />

                <Tooltip
                  formatter={value =>
                    `₹${value.toLocaleString('en-IN')}`
                  }
                />

                <Legend />

                <Bar
                  dataKey="amount"
                  name="Amount"
                  fill="#6366f1"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

        </section>

        {/* Transaction Form */}
        <section className="transactions">

          <h2>
            {editingId ? 'Edit Transaction' : 'Add New Transaction'}
          </h2>

          <form onSubmit={addTransaction}>

            <input
              type="text"
              placeholder="Transaction title"
              value={title}
              maxLength={60}
              onChange={event => {
                setTitle(event.target.value)
                setFormError('')
              }}
              required
            />

            <select
              value={category}
              onChange={event => setCategory(event.target.value)}
              required
            >
              <option value="Food">Food</option>
              <option value="Travel">Travel</option>
              <option value="Shopping">Shopping</option>
              <option value="Education">Education</option>
              <option value="Bills">Bills</option>
              <option value="Salary">Salary</option>
              <option value="Other">Other</option>
            </select>

            <select
              value={type}
              onChange={event => setType(event.target.value)}
              required
            >
              <option value="Expense">Expense</option>
              <option value="Income">Income</option>
            </select>

            <input
              type="number"
              placeholder="Enter amount"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={event => {
                setAmount(event.target.value)
                setFormError('')
              }}
              required
            />

            <label htmlFor="transaction-date">
              Transaction Date
            </label>

            <input
              id="transaction-date"
              type="date"
              value={date}
              onChange={event => setDate(event.target.value)}
              required
            />

            {formError && (
              <p className="error">{formError}</p>
            )}

            {formMessage && (
              <p className="success-message">{formMessage}</p>
            )}

            <button type="submit" disabled={saving}>
              {saving
                ? 'Saving...'
                : editingId
                  ? 'Update Transaction'
                  : 'Add Transaction'}
            </button>

            {editingId && (
              <button type="button" onClick={resetForm}>
                Cancel Edit
              </button>
            )}

          </form>

          {/* Recent Transactions */}
          <h2>Recent Transactions</h2>

          {/* Search, Filter and Sort */}
          <div className="transaction-controls">

            <input
              type="text"
              placeholder="Search by title, category or type..."
              value={searchTerm}
              onChange={event => setSearchTerm(event.target.value)}
            />

            <select
              value={typeFilter}
              onChange={event => setTypeFilter(event.target.value)}
              aria-label="Filter by transaction type"
            >
              <option value="all">All Transactions</option>
              <option value="Income">Income Only</option>
              <option value="Expense">Expenses Only</option>
            </select>

            <select
              value={sortOrder}
              onChange={event => setSortOrder(event.target.value)}
              aria-label="Sort transactions"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="highest">Highest Amount</option>
              <option value="lowest">Lowest Amount</option>
            </select>

          </div>

          {loading && <p>Loading transactions...</p>}

          {error && <p className="error">{error}</p>}

          {!loading && filteredTransactions.length === 0 && (
            <p>No matching transactions found.</p>
          )}

          {filteredTransactions.map(item => (
            <div className="transaction" key={item._id}>

              <div>
                <strong>{item.title}</strong>
                <p>{item.category}</p>
                <small>
                  {new Date(item.date).toLocaleDateString('en-IN')}
                </small>
              </div>

              <span className={item.type === 'Income' ? 'income' : 'expense'}>
                {item.type === 'Income' ? '+' : '-'}₹
                {Number(item.amount).toLocaleString('en-IN')}
              </span>

              <button
                className="edit-btn"
                onClick={() => editTransaction(item)}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => deleteTransaction(item._id)}
              >
                Delete
              </button>

            </div>
          ))}

        </section>

      </main>
    </div>
  )
}

export default App
