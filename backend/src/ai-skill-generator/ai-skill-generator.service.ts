import { zodTextFormat } from 'openai/helpers/zod';
import { Injectable, InternalServerErrorException } from '@nestjs/common';
import OpenAI from 'openai';
import { UserData } from '../types/UserTypes';
import { SkillTree, skillTreeSchema } from '../types/SkillTreeTypes';

@Injectable()
export class AiSkillGeneratorService {
  async generateSkillTree(userData: UserData): Promise<string | SkillTree | null> {
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      throw new InternalServerErrorException('OPENAI_API_KEY is not configured');
    }

    const openai = new OpenAI({ apiKey });
    const { competence, framework, level } = userData;

    const frameworkText = framework
      ? `Include skills and topics related to ${framework} and make it exactly in two topics.`
      : '';

    const response = await openai.responses.parse({
      model: 'gpt-5.4-nano',
      input: [
        {
          role: 'system',
          content: `Generate a list of questions for a ${level} level ${competence} developer preparing for a technical interview.
          Return a simple nested tree where there're root nodes with 'name' property describing an area of knowledge shortly, and questions as 'children' property.
          If level of a candidate is Junior, then make it 9 topics with 2 questions in each. If level of candidate is Middle, then make it 6 topics 
          with 3 questions in each (1 questions junior level, 2 questions middle level). If level of candidate is Senior, then make it 6 topics with 3 questions in 
          each (1 junior, 1 middle and 1 senior level questions).
          ${frameworkText}`,
        },
      ],
      text: {
        format: zodTextFormat(skillTreeSchema, 'skill_tree'),
      },
    });

    return response.output_parsed?.nodes ?? response.output_text;
  }
}
