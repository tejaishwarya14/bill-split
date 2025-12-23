import User from '../models/User.js';

export const subscribePush = async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.user.id, { pushSubscription: req.body });
    res.status(201).json({ message: 'Subscribed to notifications' });
  } catch (err) { res.status(500).json({ message: err.message }); }
};