import express from 'express';
import { addExpense, deleteExpense, sendSummary } from '../controllers/expenseController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, addExpense);
router.delete('/:id', protect, deleteExpense);
router.post('/:id/summary', protect, sendSummary);

export default router;