import { AiSkillGeneratorService } from './ai-skill-generator.service';
import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import { userDataSchema } from '../types/UserTypes';

@Controller('ai-skill-generator')
export class AiSkillGeneratorController {
  constructor(private aiSkillGeneratorService: AiSkillGeneratorService) {}

  @Get()
  generateSkillTree(
    @Query('competence') competence: string,
    @Query('level') level: string,
    @Query('framework') framework?: string,
  ) {
    const parsed = userDataSchema.safeParse({ competence, framework, level });

    if (!parsed.success) {
      throw new BadRequestException(parsed.error.flatten().fieldErrors);
    }

    return this.aiSkillGeneratorService.generateSkillTree(parsed.data);
  }
}
