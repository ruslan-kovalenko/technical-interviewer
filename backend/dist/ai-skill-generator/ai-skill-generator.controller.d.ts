import { AiSkillGeneratorService } from './ai-skill-generator.service';
export declare class AiSkillGeneratorController {
    private aiSkillGeneratorService;
    constructor(aiSkillGeneratorService: AiSkillGeneratorService);
    generateSkillTree(competence: string, level: string, framework?: string): Promise<string | import("../types/SkillTreeTypes").SkillTree | null>;
}
