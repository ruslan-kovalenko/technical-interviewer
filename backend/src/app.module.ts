import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AiSkillGeneratorModule } from './ai-skill-generator/ai-skill-generator.module';
import { GoogleAuthModule } from './google-auth/google-auth.module';
import { PrismaModule } from './prisma/prisma.module';
import { AssessmentModule } from './assessment/assessment.module';
import { QuestionAnswerModule } from './question-answer/question-answer.module';

@Module({
  controllers: [AppController],
  imports: [PrismaModule, AiSkillGeneratorModule, GoogleAuthModule, AssessmentModule, QuestionAnswerModule],
})
export class AppModule {}
