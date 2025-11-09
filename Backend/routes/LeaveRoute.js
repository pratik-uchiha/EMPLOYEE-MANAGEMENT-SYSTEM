import express from 'express';
import { verifyUser, adminOnly } from '../middleware/AuthUser.js';
import { createLeave, myLeaves, listLeaves, approveLeave, rejectLeave } from '../controllers/LeaveController.js';

const router = express.Router();

// Employee endpoints
router.post('/leave', verifyUser, createLeave);
router.get('/leave/mine', verifyUser, myLeaves);

// Admin endpoints
router.get('/leave', verifyUser, adminOnly, listLeaves);
router.patch('/leave/:id/approve', verifyUser, adminOnly, approveLeave);
router.patch('/leave/:id/reject', verifyUser, adminOnly, rejectLeave);

export default router;
