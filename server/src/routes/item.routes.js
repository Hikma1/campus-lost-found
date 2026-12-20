import { Router } from 'express';
import {
  getItems, getItemById, createItem,
  updateItem, deleteItem, markResolved,
  getMyItems, getStats, getLandingStats,
} from '../controllers/item.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { createItemSchema, updateItemSchema } from '../schemas/item.schema.js';

const router = Router();

// Public — landing page aggregate counts only (no item data)
router.get('/landing-stats', getLandingStats);

// All routes below require authentication
router.get('/stats',    authenticate, getStats);
router.get('/my',       authenticate, getMyItems);
router.get('/',         authenticate, getItems);
router.get('/:id',      authenticate, getItemById);
router.post('/',        authenticate, validate(createItemSchema), createItem);
router.patch('/:id',    authenticate, validate(updateItemSchema), updateItem);
router.delete('/:id',   authenticate, deleteItem);
router.patch('/:id/resolve', authenticate, markResolved);

export default router;
