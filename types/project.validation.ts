import { z } from 'zod';

/** Validates dates in YYYY-MM-DD format. */
export const projectDateSchema = z.iso.date();

/** Image asset associated with a project. */
export const projectMediaSchema = z.strictObject({
  src: z.string().min(1),
  alt: z.string().min(1),
});

/** External resource associated with a project. */
export const projectLinkSchema = z.strictObject({
  label: z.string().min(1),
  icon: z.string().min(1),
  url: z.url(),
});

/** Common properties shared by projects and initiatives. */
const projectBaseSchema = z.strictObject({
  id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  displayName: z.string().min(1),
  summary: z.string().min(1),
  role: z.string().min(1),
  industry: z.string().min(1),
  tags: z.array(z.string().min(1)),
  links: z.array(projectLinkSchema),
  content: z.string(),
});

/** Initiative associated with a complex project. */
export const projectInitiativeSchema = projectBaseSchema;

/** Complete portfolio project. */
export const projectSchema = projectBaseSchema
  .extend({
    startedAt: projectDateSchema,
    endedAt: projectDateSchema.nullable(),
    isCurrent: z.boolean(),
    isArchived: z.boolean(),
    type: z.enum(['personal', 'professional', 'open-source']),
    companyName: z.string(),
    thumbnail: projectMediaSchema,
    artwork: projectMediaSchema,
    initiatives: z.array(projectInitiativeSchema),
    metadata: z.strictObject({
      assistantContext: z.string().min(1),
    }),
  })
  .refine(({ startedAt, endedAt }) => !endedAt || endedAt >= startedAt, {
    message: 'endedAt cannot be earlier than startedAt.',
    path: ['endedAt'],
  });

/** Collection of portfolio projects. */
export const projectsSchema = z.array(projectSchema);
