import { Router } from 'express';
import { buyTicket, mpesaCallback } from '../controllers/ticketController';

const router = Router();

router.post('/', buyTicket);
router.post('/callback', mpesaCallback);

export default router;
