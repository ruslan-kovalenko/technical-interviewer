import { UserData } from '../types/UserTypes';
import { SkillTree } from '../types/SkillTreeTypes';
export declare class AiSkillGeneratorService {
    generateSkillTree(userData: UserData): Promise<string | SkillTree | null>;
}
