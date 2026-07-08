import { z } from 'zod';
export type EvaluateResult = {
    score: number;
    strengths: string[];
    weaknesses: string[];
};
export declare const evaluateSchema: z.ZodObject<{
    score: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    score: number;
}, {
    score: number;
}>;
