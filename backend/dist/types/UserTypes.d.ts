import { z } from 'zod';
export declare enum Competence {
    Fullstack = "Fullstack",
    Frontend = "Frontend",
    Backend = "Backend"
}
export declare enum FrontendFamework {
    React = "React",
    Vue = "Vue",
    Angular = "Angular"
}
export declare enum Level {
    Junior = "Junior",
    Middle = "Middle",
    Senior = "Senior"
}
export type UserData = {
    competence: Competence;
    framework?: FrontendFamework;
    level: Level;
};
export declare const userDataSchema: z.ZodEffects<z.ZodObject<{
    competence: z.ZodNativeEnum<typeof Competence>;
    framework: z.ZodEffects<z.ZodOptional<z.ZodNativeEnum<typeof FrontendFamework>>, FrontendFamework | undefined, unknown>;
    level: z.ZodNativeEnum<typeof Level>;
}, "strip", z.ZodTypeAny, {
    competence: Competence;
    level: Level;
    framework?: FrontendFamework | undefined;
}, {
    competence: Competence;
    level: Level;
    framework?: unknown;
}>, any, any>;
export declare const assessmentSchema: z.ZodEffects<z.ZodObject<{
    competence: z.ZodNativeEnum<typeof Competence>;
    framework: z.ZodEffects<z.ZodOptional<z.ZodNativeEnum<typeof FrontendFamework>>, FrontendFamework | undefined, unknown>;
    level: z.ZodNativeEnum<typeof Level>;
} & {
    email: z.ZodString;
}, "strip", z.ZodTypeAny, {
    competence: Competence;
    level: Level;
    email: string;
    framework?: FrontendFamework | undefined;
}, {
    competence: Competence;
    level: Level;
    email: string;
    framework?: unknown;
}>, any, any>;
export type AssessmentDto = z.infer<typeof assessmentSchema>;
export declare const answerDataSchema: z.ZodObject<{
    assessmentId: z.ZodNumber;
    topic: z.ZodString;
    questionIndex: z.ZodNumber;
    question: z.ZodString;
    answer: z.ZodString;
}, "strip", z.ZodTypeAny, {
    assessmentId: number;
    topic: string;
    questionIndex: number;
    question: string;
    answer: string;
}, {
    assessmentId: number;
    topic: string;
    questionIndex: number;
    question: string;
    answer: string;
}>;
export declare const questionRequestSchema: z.ZodObject<{
    assessmentId: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    assessmentId: number;
}, {
    assessmentId: number;
}>;
