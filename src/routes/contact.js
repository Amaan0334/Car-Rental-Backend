import express from 'express';
import { submitContact, getContacts } from '../controllers/contactController.js';

const router = express.Router();

router.get('/', getContacts);
router.post('/', submitContact);

export default router;
