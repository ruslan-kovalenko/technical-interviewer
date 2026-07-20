import { z } from 'zod';

export enum Competence {
  Fullstack = 'Fullstack',
  Frontend = 'Frontend',
  Backend = 'Backend',
}

export enum FrontendFamework {
  React = 'React',
  Vue = 'Vue',
  Angular = 'Angular',
}

export enum Level {
  Junior = 'Junior',
  Middle = 'Middle',
  Senior = 'Senior',
}

export type UserData = {
  competence: Competence;
  framework?: FrontendFamework;
  level: Level;
};

const frameworkSchema = z.preprocess(
  (value) => (value === '' || value === null || value === undefined ? undefined : value),
  z.nativeEnum(FrontendFamework).optional(),
);

const competenceLevelSchema = z.object({
  competence: z.nativeEnum(Competence),
  framework: frameworkSchema,
  level: z.nativeEnum(Level),
});

const withFrameworkCompetenceRules = <T extends z.ZodTypeAny>(schema: T) =>
  schema.refine(
    (data: { competence: Competence; framework?: FrontendFamework }) =>
      data.competence !== Competence.Backend || data.framework === undefined,
    {
      message: 'Framework must not be specified for Backend competence',
      path: ['framework'],
    },
  );

export const emailSchema = z.string().email();

export const userDataSchema = withFrameworkCompetenceRules(competenceLevelSchema);

export const assessmentSchema = withFrameworkCompetenceRules(
  competenceLevelSchema.extend({
    email: emailSchema,
  }),
);

export type AssessmentDto = z.infer<typeof assessmentSchema>;

export const answerDataSchema = z.object({
  assessmentId: z.number().int().positive(),
  topic: z.string().min(1),
  questionIndex: z.number().int().max(3),
  question: z.string(),
  answer: z.string(),
});

export const questionRequestSchema = z.object({
  assessmentId: z.coerce.number().int().positive(),
});
