import express from 'express';
const router = express.Router();
import {
    createContactMessage,
    getContactMessages,
    updateContactStatus,
    deleteContactMessage,
} from '../controllers/contactController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

router.route('/').post(createContactMessage).get(protect, admin, getContactMessages);
router
    .route('/:id')
    .put(protect, admin, updateContactStatus)
    .delete(protect, admin, deleteContactMessage);

export default router;
