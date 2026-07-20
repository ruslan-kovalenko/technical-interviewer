import { BadRequestException, Body, Controller, Get, NotFoundException, Post, Query } from '@nestjs/common';
import { AssessmentService } from './assessment.service';
import { assessmentSchema, emailSchema } from '../types/UserTypes';
import { QuestionAnswerService } from 'src/question-answer/question-answer.service';
import { GoogleAuthService } from 'src/google-auth/google-auth.service';
import { Assessment } from '@prisma/client';
import { InterviewProgress } from 'src/types/QuestionTypes';

@Controller('assessment')
export class AssessmentController {
  constructor(
    private readonly assessmentService: AssessmentService, 
    private readonly questionAnswerService: QuestionAnswerService,
    private readonly userService: GoogleAuthService
  ) {}
  
  @Get()
  async startedAssessment(@Query('email') email: string): Promise<Assessment | null> {
    const parsed = emailSchema.safeParse(email);

    if (!parsed.success) {
      throw new BadRequestException(parsed.error.flatten().fieldErrors);
    }

    const user = await this.userService.getUser(email);

    if (!user) return null;

    const assessment = await this.assessmentService.startedAssessment(user.id);

    return assessment;
  }

  @Post()
  async createAssessment(@Body() body: unknown): Promise<InterviewProgress> {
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
