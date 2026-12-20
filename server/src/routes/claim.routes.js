import { Router } from 'express';
import {
  createClaim, getClaimsForItem,
  updateClaimStatus, getMyClaims,
} from '../controllers/claim.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';

const router = Router();

router.post('/items/:itemId', authenticate, createClaim);
router.get('/items/:itemId', authenticate, getClaimsForItem);
router.patch('/:claimId/status', authenticate, updateClaimStatus);
router.get('/my', authenticate, getMyClaims);

export default router;
