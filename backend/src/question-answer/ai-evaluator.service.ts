import { Injectable, InternalServerErrorException } from '@nestjs/common';
import OpenAI from 'openai';
import { zodTextFormat } from 'openai/helpers/zod';
import { evaluateSchema } from '../types/EvaluateTypes';

@Injectable()
export class AiEvaluatorService {
  async evaluateAnswer(question: string, answer: string): Promise<number> {
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      throw new InternalServerErrorException('OPENAI_API_KEY is not configured');
    }

    const openai = new OpenAI({ apiKey });

    const response = await openai.responses.parse({
      model: 'gpt-5.4-nano',
      input: [
        {
          role: 'system',
          content: `You are a technical interview evaluator.
            Evaluate ONLY the candidate's answer to the given question.
            Score from 0 to 100:
            - 0: empty, irrelevant, or completely wrong
            - 1-40: major gaps or serious misconceptions
            - 41-70: partially correct, missing important details
            - 71-90: mostly correct with minor gaps
            - 91-100: complete, accurate, and well explained
            Return strengths and weaknesses as short bullet points about the candidate's answer.`,
        },
        {
          role: 'user',
          content: `Question:\n${question}\n\nCandidate's answer:\n${answer}`,
        },
      ],
      text: {
        format: zodTextFormat(evaluateSchema, 'evaluate_result'),
      },
    });

    if (!response.output_parsed) {
      throw new InternalServerErrorException('Failed to parse AI evaluation response');
    }

    return response.output_parsed.score;
  }
}
