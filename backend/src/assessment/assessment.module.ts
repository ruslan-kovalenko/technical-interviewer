import { Module } from '@nestjs/common';
import { AssessmentController } from './assessment.controller';
import { AssessmentService } from './assessment.service';
import { QuestionAnswerService } from 'src/question-answer/question-answer.service';

@Module({
  controllers: [AssessmentController],
  providers: [AssessmentService, QuestionAnswerService],
  exports: [AssessmentService],
})
export class AssessmentModule {}
