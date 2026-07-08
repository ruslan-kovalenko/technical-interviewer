import { z } from 'zod';
export type SkillTreeNode = {
    name: string;
    children: string[];
};
export type SkillTree = SkillTreeNode[];
export declare const skillTreeNodeSchema: z.ZodObject<{
    name: z.ZodString;
    children: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    name: string;
    children: string[];
}, {
    name: string;
    children: string[];
}>;
export declare const skillTreeSchema: z.ZodObject<{
    nodes: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        children: z.ZodArray<z.ZodString, "many">;
    }, "strip", z.ZodTypeAny, {
        name: string;
        children: string[];
    }, {
        name: string;
        children: string[];
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    nodes: {
        name: string;
        children: string[];
    }[];
}, {
    nodes: {
        name: string;
        children: string[];
    }[];
}>;
