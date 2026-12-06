import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const L = z.object({ es: z.string().min(1), en: z.string().min(1) });
const LList = z.object({ es: z.array(z.string()), en: z.array(z.string()) });
const url = z.string().regex(/^https:\/\//, 'debe ser https://');

export const TRACKS = ['data-bi', 'ia-ds', 'software', 'ops-qa'] as const;

const projects = defineCollection({
  loader: file('src/content/projects.json'),
  schema: z
    .object({
      order: z.number(),
      title: L,
      tagline: L,
      status: z.enum(['live', 'architecture', 'in-progress']),
      evidence: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]), // política de enlaces 10.0
      tracks: z.array(z.enum(TRACKS)).min(1),
      term: z.string().regex(/^\d{4}-[12]$/), // periodo académico UPC, p. ej. 2026-2
      course: z.string().optional(),
      context: z.enum(['academico', 'profesional', 'investigacion']),
      team: z.object({ size: z.number().optional(), credits: z.array(z.string()) }).optional(),
      role: L,
      problem: L,
      approach: L,
      contributions: LList,
      metrics: z.array(
        z.object({ value: z.string(), label: L, baseline: L.optional(), source: z.string().min(3) }),
      ),
      note: L.optional(),
      stack: z.array(z.string()).min(1),
      links: z.array(z.object({ kind: z.enum(['repo', 'demo', 'report', 'video']), url, label: z.string().optional() })),
      roadmap: z.array(L).optional(),
    })
    .superRefine((p, ctx) => {
      const has = (k: string) => p.links.some((l) => l.kind === k);
      if (p.status === 'live' && !has('demo')) ctx.addIssue({ code: 'custom', message: 'status live exige un link demo' });
      if (p.status === 'in-progress' && !p.roadmap?.length) ctx.addIssue({ code: 'custom', message: 'in-progress exige roadmap' });
      if (p.evidence >= 3 && has('repo')) ctx.addIssue({ code: 'custom', message: 'evidence 3-4 prohíbe enlazar el repo' });
    }),
});

export const collections = { projects };
