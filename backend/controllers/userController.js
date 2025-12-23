import User from '../models/User.js';

export const addFriend = async (req, res) => {
  const { name } = req.body; // Only name is needed now
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Level 1: Prevent duplicate names in the list
    if (!user.friends.includes(name)) {
      user.friends.push(name);
      await user.save();
    }
    
    // Return the updated list to the frontend
    res.status(200).json(user.friends);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getFriends = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.json(user.friends || []);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ... addFriend and getFriends logic ...

export const updateProfile = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user.id, 
      { username: req.body.username }, 
      { new: true }
    ).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const removeFriend = async (req, res) => {
  const { name } = req.body;
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.friends = user.friends.filter(f => f !== name);
    await user.save();
    
    res.status(200).json(user.friends);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getFriendDetails = async (req, res) => {
  const { friendName } = req.params;
  try {
    const currentUser = await User.findById(req.user.id);
    
    // Find all groups where both users are members
    const sharedGroups = await Group.find({
      members: { $all: [currentUser.username, friendName] }
    }).select('name');

    // Find all expenses where both participated
    const allExpenses = await Expense.find({
      groupId: { $in: sharedGroups.map(g => g._id) },
      'participants.user': { $all: [currentUser.username, friendName] }
    }).populate('groupId', 'name');

    // Calculate net balance
    let balance = 0;
    allExpenses.forEach(expense => {
      const currentUserShare = expense.participants.find(p => p.user === currentUser.username)?.amount || 0;
      const friendShare = expense.participants.find(p => p.user === friendName)?.amount || 0;
      
      if (expense.paidBy === currentUser.username) {
        balance += friendShare; // Friend owes you
      } else if (expense.paidBy === friendName) {
        balance -= currentUserShare; // You owe friend
      }
    });

    res.json({
      sharedGroups: sharedGroups.map(g => g.name),
      expenses: allExpenses,
      balance // positive = friend owes you, negative = you owe friend
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};