import mongoose from 'mongoose';

const expenseSchema = new mongoose.Schema({
  description: { type: String, required: true },
  amount: { type: Number, required: true },
  paidBy: { type: String, required: true }, // Name of the person who paid
  groupId: { type: mongoose.Schema.Types.ObjectId, ref: 'Group', required: true },
  category: { type: String, default: 'Other' },
  splitType: { type: String, enum: ['equal', 'percentage', 'exact'], default: 'equal' },
  participants: [{
    user: { type: String, required: true }, // Friend's name as a string
    amount: { type: Number },
    percentage: { type: Number }
  }]
}, { timestamps: true });

// FIX: Add the default export
const Expense = mongoose.model('Expense', expenseSchema);
export default Expense;