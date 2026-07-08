import { BadRequestException, Body, Controller, NotFoundException, Post } from '@nestjs/common';
import { AssessmentService } from './assessment.service';
import { assessmentSchema } from '../types/UserTypes';
import { QuestionAnswerService } from 'src/question-answer/question-answer.service';

@Controller('assessment')
export class AssessmentController {
  constructor(
    private readonly assessmentService: AssessmentService, 
    private questionAnswerService: QuestionAnswerService,
  ) {}

  @Post()
  async createAssessment(@Body() body: unknown) {
    const parsed = assessmentSchema.safeParse(body);

    if (!parsed.success) {
      throw new BadRequestException(parsed.error.flatten().fieldErrors);
    }

    const existingUser = await this.assessmentService.getUser(parsed.data.email);

    if (!existingUser) {
      throw new NotFoundException('User with this email not found');
    }

    const createdAssessment = await this.assessmentService.createAssessment(existingUser.id, parsed.data);

    return this.questionAnswerService.getQuestionWrapper(createdAssessment.id, null);
  }
}
