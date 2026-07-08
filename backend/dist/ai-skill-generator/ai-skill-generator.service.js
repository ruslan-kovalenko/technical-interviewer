"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiSkillGeneratorService = void 0;
const zod_1 = require("openai/helpers/zod");
const common_1 = require("@nestjs/common");
const openai_1 = __importDefault(require("openai"));
const SkillTreeTypes_1 = require("../types/SkillTreeTypes");
let AiSkillGeneratorService = class AiSkillGeneratorService {
    async generateSkillTree(userData) {
        const apiKey = process.env.OPENAI_API_KEY;
        if (!apiKey) {
            throw new common_1.InternalServerErrorException('OPENAI_API_KEY is not configured');
        }
        const openai = new openai_1.default({ apiKey });
        const { competence, framework, level } = userData;
        const frameworkText = framework
            ? `Include skills and topics related to ${framework} and make it exactly in two topics.`
            : '';
        const response = await openai.responses.parse({
            model: 'gpt-5.4-nano',
            input: [
                {
                    role: 'system',
                    content: `Generate a list of questions for a ${level} level ${competence} developer preparing for a technical interview.
          Return a simple nested tree where there're root nodes with 'name' property describing an area of knowledge shortly, and questions as 'children' property.
          If level of a candidate is Junior, then make it 9 topics with 2 questions in each. If level of candidate is Middle, then make it 6 topics 
          with 3 questions in each (1 questions junior level, 2 questions middle level). If level of candidate is Senior, then make it 6 topics with 3 questions in 
          each (1 junior, 1 middle and 1 senior level questions).
          ${frameworkText}`,
                },
            ],
            text: {
                format: (0, zod_1.zodTextFormat)(SkillTreeTypes_1.skillTreeSchema, 'skill_tree'),
            },
        });
        return response.output_parsed?.nodes ?? response.output_text;
    }
};
exports.AiSkillGeneratorService = AiSkillGeneratorService;
exports.AiSkillGeneratorService = AiSkillGeneratorService = __decorate([
    (0, common_1.Injectable)()
], AiSkillGeneratorService);
//# sourceMappingURL=ai-skill-generator.service.js.map