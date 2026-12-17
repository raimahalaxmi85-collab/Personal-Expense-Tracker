
const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');

const allowedCategories = [
  'Food',
  'Travel',
  'Shopping',
  'Education',
  'Bills',
  'Salary',
  'Other'
];

const allowedTypes = ['Income', 'Expense'];

// Validate transaction details
function validateTransaction(data) {
  const { title, category, amount, type, date } = data;

  if (typeof title !== 'string' || !title.trim()) {
    return 'Transaction title is required.';
  }

  if (title.trim().length > 60) {
    return 'Title cannot exceed 60 characters.';
  }

  if (!allowedCategories.includes(category)) {
    return 'Please select a valid category.';
  }

  if (!Number.isFinite(amount) || amount <= 0) {
    return 'Amount must be a valid number greater than zero.';
  }

  if (!allowedTypes.includes(type)) {
    return 'Please select a valid transaction type.';
  }

  if (date !== undefined && Number.isNaN(new Date(date).getTime())) {
    return 'Please provide a valid transaction date.';
  }

  return null;
}

// GET all transactions
router.get('/', async (req, res) => {
  try {
    const transactions = await Transaction.find().sort({ date: -1 });
    res.status(200).json(transactions);
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch transactions.'
    });
  }
});

// ADD transaction
router.post('/', async (req, res) => {
  try {
    const validationError = validateTransaction(req.body);

    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const { title, category, amount, type, date } = req.body;

    const transaction = new Transaction({
      title: title.trim(),
      category,
      amount,
      type,
      date
    });

    const savedTransaction = await transaction.save();

    res.status(201).json(savedTransaction);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// UPDATE transaction
router.put('/:id', async (req, res) => {
  try {
    const validationError = validateTransaction(req.body);

    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const { title, category, amount, type, date } = req.body;

    const updatedTransaction = await Transaction.findByIdAndUpdate(
      req.params.id,
      {
        title: title.trim(),
        category,
        amount,
        type,
        date
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedTransaction) {
      return res.status(404).json({
        message: 'Transaction not found.'
      });
    }

    res.status(200).json(updatedTransaction);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE transaction
router.delete('/:id', async (req, res) => {
  try {
    const deletedTransaction = await Transaction.findByIdAndDelete(
      req.params.id
    );

    if (!deletedTransaction) {
      return res.status(404).json({
        message: 'Transaction not found.'
      });
    }

    res.status(200).json({
      message: 'Transaction deleted successfully.'
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;

