import prisma from '../lib/prisma.js';
import { AppError } from '../middleware/error.middleware.js';
import { itemQuerySchema } from '../schemas/item.schema.js';

const itemSelect = {
  id: true,
  type: true,
  title: true,
  description: true,
  category: true,
  status: true,
  location: true,
  date: true,
  imageUrls: true,
  tags: true,
  createdAt: true,
  updatedAt: true,
  reportedBy: {
    select: { id: true, fullName: true, avatarUrl: true },
  },
  _count: { select: { claims: true } },
};

export const getItems = async (req, res, next) => {
  try {
    const query = itemQuerySchema.parse(req.query);
    const { type, category, status, q, page, limit, sort } = query;

    const where = {
      ...(type && { type }),
      ...(category && { category }),
      ...(status ? { status } : { status: 'active' }),
      ...(q && {
        OR: [
          { title: { contains: q, mode: 'insensitive' } },
          { description: { contains: q, mode: 'insensitive' } },
          { location: { contains: q, mode: 'insensitive' } },
          { tags: { has: q.toLowerCase() } },
        ],
      }),
    };

    const [total, items] = await Promise.all([
      prisma.item.count({ where }),
      prisma.item.findMany({
        where,
        select: itemSelect,
        orderBy: { createdAt: sort === 'oldest' ? 'asc' : 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
    ]);

    res.json({
      success: true,
      data: items,
      pagination: { total, page, limit, totalPages: Math.ceil(total / limit) },
    });
  } catch (err) {
    next(err);
  }
};

export const getItemById = async (req, res, next) => {
  try {
    const item = await prisma.item.findUnique({
      where: { id: req.params.id },
      select: {
        ...itemSelect,
        claims: {
          where: { claimantId: req.user.id },
          select: { id: true, status: true, createdAt: true },
        },
      },
    });

    if (!item) throw new AppError('Item not found.', 404);
    res.json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

export const createItem = async (req, res, next) => {
  try {
    const { type, title, description, category, location, date, imageUrls, tags } = req.body;

    const item = await prisma.item.create({
      data: {
        type,
        title,
        description,
        category,
        location,
        date: new Date(date),
        imageUrls: imageUrls || [],
        tags: tags || [],
        reportedById: req.user.id,
      },
      select: itemSelect,
    });

    res.status(201).json({ success: true, message: 'Item reported successfully.', data: item });
  } catch (err) {
    next(err);
  }
};

export const updateItem = async (req, res, next) => {
  try {
    const item = await prisma.item.findUnique({ where: { id: req.params.id } });
    if (!item) throw new AppError('Item not found.', 404);
    if (item.reportedById !== req.user.id) {
      throw new AppError('You can only edit your own reports.', 403);
    }

    const updated = await prisma.item.update({
      where: { id: req.params.id },
      data: {
        ...req.body,
        ...(req.body.date && { date: new Date(req.body.date) }),
      },
      select: itemSelect,
    });

    res.json({ success: true, message: 'Item updated.', data: updated });
  } catch (err) {
    next(err);
  }
};

export const deleteItem = async (req, res, next) => {
  try {
    const item = await prisma.item.findUnique({ where: { id: req.params.id } });
    if (!item) throw new AppError('Item not found.', 404);
    if (item.reportedById !== req.user.id) {
      throw new AppError('You can only delete your own reports.', 403);
    }

    await prisma.item.delete({ where: { id: req.params.id } });
    res.json({ success: true, message: 'Item deleted.' });
  } catch (err) {
    next(err);
  }
};

export const markResolved = async (req, res, next) => {
  try {
    const item = await prisma.item.findUnique({ where: { id: req.params.id } });
    if (!item) throw new AppError('Item not found.', 404);
    if (item.reportedById !== req.user.id) {
      throw new AppError('Only the reporter can mark this item as resolved.', 403);
    }

    const updated = await prisma.item.update({
      where: { id: req.params.id },
      data: { status: 'resolved' },
      select: itemSelect,
    });

    res.json({ success: true, message: 'Item marked as resolved.', data: updated });
  } catch (err) {
    next(err);
  }
};

export const getMyItems = async (req, res, next) => {
  try {
    const items = await prisma.item.findMany({
      where: { reportedById: req.user.id },
      select: itemSelect,
      orderBy: { createdAt: 'desc' },
    });

    res.json({ success: true, data: items });
  } catch (err) {
    next(err);
  }
};

// Authenticated — full stats for dashboard header
export const getStats = async (req, res, next) => {
  try {
    const [totalLost, totalFound, totalResolved] = await Promise.all([
      prisma.item.count({ where: { type: 'lost', status: 'active' } }),
      prisma.item.count({ where: { type: 'found', status: 'active' } }),
      prisma.item.count({ where: { status: 'resolved' } }),
    ]);

    res.json({ success: true, data: { totalLost, totalFound, totalResolved } });
  } catch (err) {
    next(err);
  }
};

// Public — only aggregate counts for the landing page, zero item data exposed
export const getLandingStats = async (req, res, next) => {
  try {
    const [totalLost, totalFound, totalResolved] = await Promise.all([
      prisma.item.count({ where: { type: 'lost', status: 'active' } }),
      prisma.item.count({ where: { type: 'found', status: 'active' } }),
      prisma.item.count({ where: { status: 'resolved' } }),
    ]);

    res.json({ success: true, data: { totalLost, totalFound, totalResolved } });
  } catch (err) {
    next(err);
  }
};
