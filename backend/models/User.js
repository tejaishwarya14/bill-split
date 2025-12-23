import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  // Level 1: Just names, no emails or complex objects
  friends: [{ type: String }] 
}, { timestamps: true });

export default mongoose.model('User', userSchema);