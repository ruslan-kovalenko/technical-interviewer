import { Module } from '@nestjs/common';
import { AssessmentController } from './assessment.controller';
import { AssessmentService } from './assessment.service';
import { QuestionAnswerService } from 'src/question-answer/question-answer.service';
import { GoogleAuthService } from 'src/google-auth/google-auth.service';

@Module({
  controllers: [AssessmentController],
  providers: [AssessmentService, QuestionAnswerService, GoogleAuthService],
  exports: [AssessmentService],
})
export class AssessmentModule {}
