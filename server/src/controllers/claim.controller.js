import prisma from '../lib/prisma.js';
import { AppError } from '../middleware/error.middleware.js';
import { z } from 'zod';

const createClaimSchema = z.object({
  message: z.string().min(10, 'Please provide more details').max(1000),
});

export const createClaim = async (req, res, next) => {
  try {
    const result = createClaimSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: result.error.errors.map((e) => ({ field: e.path.join('.'), message: e.message })),
      });
    }

    const { message } = result.data;
    const { itemId } = req.params;

    const item = await prisma.item.findUnique({
      where: { id: itemId },
      select: { id: true, reportedById: true, status: true, title: true },
    });

    if (!item) throw new AppError('Item not found.', 404);
    if (item.status !== 'active') throw new AppError('This item is no longer active.', 400);
    if (item.reportedById === req.user.id) {
      throw new AppError('You cannot claim your own reported item.', 400);
    }

    const existing = await prisma.claim.findFirst({
      where: { itemId, claimantId: req.user.id },
    });
    if (existing) throw new AppError('You have already submitted a claim for this item.', 409);

    const claim = await prisma.claim.create({
      data: {
        itemId,
        claimantId: req.user.id,
        ownerId: item.reportedById,
        message,
      },
      select: {
        id: true,
        message: true,
        status: true,
        createdAt: true,
        claimant: { select: { id: true, fullName: true, email: true, userType: true } },
        item: { select: { id: true, title: true, type: true } },
      },
    });

    res.status(201).json({ success: true, message: 'Claim submitted successfully.', data: claim });
  } catch (err) {
    next(err);
  }
};

export const getClaimsForItem = async (req, res, next) => {
  try {
    const { itemId } = req.params;
    const item = await prisma.item.findUnique({ where: { id: itemId } });
    if (!item) throw new AppError('Item not found.', 404);
    if (item.reportedById !== req.user.id) {
      throw new AppError('Only the item reporter can view claims.', 403);
    }

    const claims = await prisma.claim.findMany({
      where: { itemId },
      select: {
        id: true,
        message: true,
        status: true,
        createdAt: true,
        claimant: { select: { id: true, fullName: true, email: true, phoneNumber: true, userType: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ success: true, data: claims });
  } catch (err) {
    next(err);
  }
};

export const updateClaimStatus = async (req, res, next) => {
  try {
    const { claimId } = req.params;
    const { status } = req.body;

    if (!['approved', 'rejected'].includes(status)) {
      throw new AppError('Status must be approved or rejected.', 400);
    }

    const claim = await prisma.claim.findUnique({
      where: { id: claimId },
      include: { item: { select: { reportedById: true } } },
    });

    if (!claim) throw new AppError('Claim not found.', 404);
    if (claim.item.reportedById !== req.user.id) {
      throw new AppError('Only the item reporter can update claims.', 403);
    }

    const updated = await prisma.claim.update({
      where: { id: claimId },
      data: { status },
    });

    // If approved, mark item as resolved
    if (status === 'approved') {
      await prisma.item.update({
        where: { id: claim.itemId },
        data: { status: 'resolved' },
      });
    }

    res.json({ success: true, message: `Claim ${status}.`, data: updated });
  } catch (err) {
    next(err);
  }
};

export const getMyClaims = async (req, res, next) => {
  try {
    const claims = await prisma.claim.findMany({
      where: { claimantId: req.user.id },
      select: {
        id: true,
        message: true,
        status: true,
        createdAt: true,
        item: {
          select: {
            id: true, title: true, type: true, category: true,
            imageUrls: true, location: true, status: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ success: true, data: claims });
  } catch (err) {
    next(err);
  }
};
