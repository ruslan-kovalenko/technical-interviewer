import { Module } from '@nestjs/common';
import { AiSkillGeneratorController } from './ai-skill-generator.controller';
import { AiSkillGeneratorService } from './ai-skill-generator.service';

@Module({
  controllers: [AiSkillGeneratorController],
  providers: [AiSkillGeneratorService],
})
export class AiSkillGeneratorModule {}
