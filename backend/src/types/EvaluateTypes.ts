import { z } from 'zod';

export type EvaluateResult = {
  score: number;
  strengths: string[];
  weaknesses: string[];
};

export const evaluateSchema = z.object({
  score: z.number().min(0).max(100),
  // strengths: z.array(z.string()),
  // weaknesses: z.array(z.string()),
});
