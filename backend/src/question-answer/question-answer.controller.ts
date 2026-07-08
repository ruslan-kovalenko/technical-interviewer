import { AiEvaluatorService } from './ai-evaluator.service';
import { BadRequestException, Body, ConflictException, Controller, Get, NotFoundException, Post, Query } from '@nestjs/common';
import { QuestionAnswerService } from './question-answer.service';
import { answerDataSchema, questionRequestSchema } from 'src/types/UserTypes';

@Controller('question-answer')
export class QuestionAnswerController {
  constructor(
    private questionAnswerService: QuestionAnswerService,
    private aiEvaluatorService: AiEvaluatorService,
  ) {}

  @Get()
  async getQuestion(@Query('assessmentId') assessmentId: string) {
    const parsed = questionRequestSchema.safeParse({ assessmentId });

    if (!parsed.success) {
      throw new BadRequestException(parsed.error.flatten().fieldErrors);
    }

    return this.questionAnswerService.getQuestionWrapper(parsed.data.assessmentId, null);
  }

  @Post()
  async provideAnswer(@Body() body: unknown) {
    const parsed = answerDataSchema.safeParse(body);

    if (!parsed.success) {
      throw new BadRequestException(parsed.error.flatten().fieldErrors);
    }

    const { answer, question, questionIndex, assessmentId, topic } = parsed.data;

    const isQuestionValid = await this.questionAnswerService.isQuestionValid(
      assessmentId,
      topic,
      question,
      questionIndex,
    );

    if (!isQuestionValid) {
      throw new NotFoundException('The question you provided not found');
    }

    const currentQuestion = await this.questionAnswerService.getQuestionWrapper(assessmentId, null);

    if (!currentQuestion.question) {
      throw new ConflictException('Assessment is already completed');
    }

    if (currentQuestion.topic !== topic || currentQuestion.questionIndex !== questionIndex) {
      throw new ConflictException('This question has already been answered or is not current');
    }

    const evaluatedScore = await this.aiEvaluatorService.evaluateAnswer(question, answer);

    await this.questionAnswerService.saveScore(topic, evaluatedScore, assessmentId, questionIndex);

    return this.questionAnswerService.getQuestionWrapper(assessmentId, evaluatedScore);
  }
}
