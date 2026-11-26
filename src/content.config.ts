import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const id = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const source = z.object({
  url: z.url(),
  note: z.string().optional(),
});

const price = z
  .object({
    id,
    title: z.string().min(1),
    amountRub: z.number().int().positive().optional(),
    kind: z.enum(['fixed', 'from', 'on-request', 'unknown']),
    unit: z.enum(['session', 'hour', 'shots', 'games', 'visit', 'unknown']),
    quantity: z.number().int().positive(),
    durationMinutes: z.number().int().positive().optional(),
    disciplineIds: z.array(id).default([]),
    conditions: z.array(z.string()).default([]),
    equipment: z.enum(['included', 'own', 'unknown']).optional(),
    order: z.number().int().nonnegative(),
    verification: z.enum(['legacy', 'confirmed', 'needs-review']),
    sources: z.array(source).min(1),
  })
  .superRefine((value, context) => {
    const requiresAmount = value.kind === 'fixed' || value.kind === 'from';
    if (requiresAmount && value.amountRub === undefined) {
      context.addIssue({ code: 'custom', message: 'Для fixed/from требуется amountRub' });
    }
    if (!requiresAmount && value.amountRub !== undefined) {
      context.addIssue({ code: 'custom', message: 'Для on-request/unknown amountRub запрещён' });
    }
  });

const services = defineCollection({
  loader: glob({ base: './src/content/services', pattern: '**/*.md' }),
  schema: z.object({
    id,
    title: z.string().min(1),
    category: z.enum(['training', 'recreational', 'additional']),
    summary: z.string().min(1),
    status: z.enum(['draft', 'published', 'archived']),
    verification: z.enum(['legacy', 'confirmed', 'needs-review']),
    sources: z.array(source).min(1),
    featured: z.boolean().default(false),
    order: z.number().int().nonnegative(),
    disciplineIds: z.array(id).default([]),
    scheduleId: id.optional(),
    booking: z.object({
      mode: z.enum(['required', 'walk-in', 'contact', 'unknown']),
      contactIds: z.array(id),
      note: z.string().optional(),
    }),
    equipment: z.enum(['included', 'own', 'mixed', 'unknown', 'not-applicable']),
    prices: z.array(price).default([]),
    pricingNote: z.string().optional(),
    requirements: z.array(z.string()).default([]),
  }),
});

export const collections = { services };
