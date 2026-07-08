import { z } from 'zod';

export type SkillTreeNode = {
  name: string;
  children: string[];
};

export type SkillTree = SkillTreeNode[];

export const skillTreeNodeSchema = z.object({
  name: z.string(),
  children: z.array(z.string()),
});

// OpenAI structured output requires a root object, not an array.
export const skillTreeSchema = z.object({
  nodes: z.array(skillTreeNodeSchema),
});
