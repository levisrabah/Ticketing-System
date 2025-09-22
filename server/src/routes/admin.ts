import { Router } from 'express';
import { getAttendees, checkIn } from '../controllers/adminController';
import { protect } from '../middleware/authMiddleware';

const router = Router();

router.get('/attendees', protect, getAttendees);
router.post('/check-in', protect, checkIn);

export default router;
