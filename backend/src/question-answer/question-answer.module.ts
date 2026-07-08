import { Module } from '@nestjs/common';
import { AssessmentModule } from '../assessment/assessment.module';
import { QuestionAnswerController } from './question-answer.controller';
import { QuestionAnswerService } from './question-answer.service';
import { AiEvaluatorService } from './ai-evaluator.service';

@Module({
  imports: [AssessmentModule],
  controllers: [QuestionAnswerController],
  providers: [QuestionAnswerService, AiEvaluatorService],
})
export class QuestionAnswerModule {}
