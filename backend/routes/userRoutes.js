import express from 'express';
// Check this line carefully! 
import { addFriend, getFriends, removeFriend, getFriendDetails, updateProfile } from '../controllers/userController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/friends', protect, getFriends);
router.post('/add-friend', protect, addFriend);
router.put('/profile', protect, updateProfile); // This will work now
router.delete('/remove-friend', protect, removeFriend);
router.get('/friend-details/:friendName', protect, getFriendDetails);
export default router;