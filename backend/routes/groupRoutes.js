import express from 'express';
import { createGroup, getMyGroups, getGroupDetails, deleteGroup } from '../controllers/groupController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, createGroup);
router.get('/', protect, getMyGroups);
router.get('/:id', protect, getGroupDetails);
router.delete('/:id', protect, deleteGroup);

export default router;