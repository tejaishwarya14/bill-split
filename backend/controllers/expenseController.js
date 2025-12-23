import Expense from '../models/Expense.js';
import Group from '../models/Group.js';
import User from '../models/User.js';
import { sendEmail } from '../utils/mailer.js';
import { sendNotification } from '../utils/push.js';

export const addExpense = async (req, res) => {
  const { groupId, description, amount, category, splitType, participants, paidBy } = req.body;
  
  try {
    let splits = [];
    
    if (splitType === 'equal') {
      const share = amount / participants.length;
      splits = participants.map(p => ({ user: p.user, amount: share }));
    } else if (splitType === 'percentage') {
      splits = participants.map(p => ({ user: p.user, amount: (amount * p.percentage) / 100 }));
    } else if (splitType === 'exact') {
      splits = participants;
    }

    const expense = await Expense.create({
      description, 
      amount, 
      category, 
      splitType, 
      participants: splits,
      paidBy,
      groupId
    });

    const group = await Group.findByIdAndUpdate(
      groupId, 
      { $push: { expenses: expense._id } }, 
      { new: true }
    ).populate('members');

    // Notify members (if you have push notifications set up)
    if (group.members) {
      group.members.forEach(member => {
        if (member._id && member._id.toString() !== req.user.id && member.pushSubscription) {
          sendNotification(member.pushSubscription, { 
            title: 'New Expense', 
            body: `${description} added to ${group.name}` 
          });
        }
      });
    }

    res.status(201).json(expense);
  } catch (err) { 
    res.status(500).json({ message: err.message }); 
  }
};

export const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);
    
    if (!expense) {
      return res.status(404).json({ message: 'Expense not found' });
    }
    
    // Get the current user's username to compare with paidBy
    const currentUser = await User.findById(req.user.id);
    
    if (expense.paidBy !== currentUser.username) {
      return res.status(403).json({ message: 'Only the payer can delete this expense' });
    }
    
    await Group.findByIdAndUpdate(expense.groupId, { $pull: { expenses: expense._id } });
    await expense.deleteOne();
    res.json({ message: 'Expense deleted' });
  } catch (err) { 
    res.status(500).json({ message: err.message }); 
  }
};

export const sendSummary = async (req, res) => {
  try {
    const group = await Group.findById(req.params.id).populate('expenses');
    const user = await User.findById(req.user.id);
    
    let html = `<h1>Expense Summary for ${group.name}</h1><table border="1"><tr><th>Desc</th><th>Amount</th><th>Category</th></tr>`;
    group.expenses.forEach(e => {
      html += `<tr><td>${e.description}</td><td>${e.amount}</td><td>${e.category}</td></tr>`;
    });
    html += `</table>`;

    await sendEmail(user.email, `Summary: ${group.name}`, html);
    res.json({ message: 'Summary sent' });
  } catch (err) { 
    res.status(500).json({ message: err.message }); 
  }
};