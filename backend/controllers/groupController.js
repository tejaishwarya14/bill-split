import Group from '../models/Group.js';
import Expense from '../models/Expense.js';

export const createGroup = async (req, res) => {
  const { name, members } = req.body; // members is now ['Alice', 'Bob']
  try {
    const newGroup = await Group.create({ 
      name, 
      creator: req.user.id, 
      members: members // Ensure your Group.js model allows [String]
    });
    res.status(201).json(newGroup);
  } catch (err) {
    console.error("Group Creation Error:", err.message);
    res.status(500).json({ message: "Failed to create group. Check server logs." });
  }
};

export const getMyGroups = async (req, res) => {
  try {
    const groups = await Group.find({ members: req.user.id })
      .populate('members', 'username profilePicture')
      .sort({ createdAt: -1 });
    res.json(groups);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const getGroupDetails = async (req, res) => {
  try {
    const group = await Group.findById(req.params.id)
      .populate('members', 'username profilePicture email')
      .populate({ 
        path: 'expenses', 
        populate: { path: 'paidBy', select: 'username' }
      });
    if (!group) return res.status(404).json({ message: 'Group not found' });
    res.json(group);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const deleteGroup = async (req, res) => {
  try {
    const group = await Group.findById(req.params.id);
    if (group.creator.toString() !== req.user.id) return res.status(403).json({ message: 'Only creator can delete' });
    
    await Expense.deleteMany({ groupId: group._id }); // Cleanup expenses
    await group.deleteOne();
    res.json({ message: 'Group deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
};