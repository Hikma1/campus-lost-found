import { z } from 'zod';

export const createItemSchema = z.object({
  type: z.enum(['lost', 'found'], { errorMap: () => ({ message: 'Type must be lost or found' }) }),
  title: z.string().min(3, 'Title must be at least 3 characters').max(120),
  description: z.string().min(10, 'Description must be at least 10 characters').max(2000),
  category: z.enum([
    'electronics', 'clothing', 'accessories', 'documents',
    'keys', 'bags', 'books', 'sports', 'other',
  ]),
  location: z.string().min(2, 'Location is required').max(200),
  date: z.string().datetime({ message: 'Invalid date format' }),
  imageUrls: z.array(z.string().url()).max(5).optional().default([]),
  tags: z.array(z.string().max(30)).max(10).optional().default([]),
});

export const updateItemSchema = createItemSchema.partial().omit({ type: true });

export const itemQuerySchema = z.object({
  type: z.enum(['lost', 'found']).optional(),
  category: z.enum([
    'electronics', 'clothing', 'accessories', 'documents',
    'keys', 'bags', 'books', 'sports', 'other',
  ]).optional(),
  status: z.enum(['active', 'resolved', 'expired']).optional(),
  q: z.string().max(100).optional(),
  page: z.coerce.number().int().min(1).optional().default(1),
  limit: z.coerce.number().int().min(1).max(50).optional().default(12),
  sort: z.enum(['newest', 'oldest']).optional().default('newest'),
});
