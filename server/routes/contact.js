import { Router } from 'express';
import { contactRateLimiter } from '../middleware/rateLimit.js';
import { validateContact } from '../middleware/validateContact.js';
import { handleContactSubmission } from '../controllers/contactController.js';

const router = Router();

router.post('/', contactRateLimiter, validateContact, handleContactSubmission);

export default router;
