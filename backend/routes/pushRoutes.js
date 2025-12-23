import express from 'express';
// Make sure this controller file actually exists!
import { subscribePush } from '../controllers/pushController.js'; 
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/subscribe', protect, subscribePush);

export default router; // <--- This is the mandatory line