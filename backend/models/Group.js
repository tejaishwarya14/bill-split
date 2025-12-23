import mongoose from 'mongoose';

const groupSchema = new mongoose.Schema({
  name: { type: String, required: true },
  creator: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  // Level 1: Updated to allow a simple list of names (strings)
  members: [{ type: String }], 
  expenses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Expense' }]
}, { timestamps: true });

// THIS IS THE LINE YOU ARE MISSING:
const Group = mongoose.model('Group', groupSchema);
export default Group;