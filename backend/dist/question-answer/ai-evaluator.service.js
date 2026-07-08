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
exports.AiEvaluatorService = void 0;
const common_1 = require("@nestjs/common");
const openai_1 = __importDefault(require("openai"));
const zod_1 = require("openai/helpers/zod");
const EvaluateTypes_1 = require("../types/EvaluateTypes");
let AiEvaluatorService = class AiEvaluatorService {
    async evaluateAnswer(question, answer) {
        const apiKey = process.env.OPENAI_API_KEY;
        if (!apiKey) {
            throw new common_1.InternalServerErrorException('OPENAI_API_KEY is not configured');
        }
        const openai = new openai_1.default({ apiKey });
        const response = await openai.responses.parse({
            model: 'gpt-5.4-nano',
            input: [
                {
                    role: 'system',
                    content: `You are a technical interview evaluator.
            Evaluate ONLY the candidate's answer to the given question.
            Score from 0 to 100:
            - 0: empty, irrelevant, or completely wrong
            - 1-40: major gaps or serious misconceptions
            - 41-70: partially correct, missing important details
            - 71-90: mostly correct with minor gaps
            - 91-100: complete, accurate, and well explained
            Return strengths and weaknesses as short bullet points about the candidate's answer.`,
                },
                {
                    role: 'user',
                    content: `Question:\n${question}\n\nCandidate's answer:\n${answer}`,
                },
            ],
            text: {
                format: (0, zod_1.zodTextFormat)(EvaluateTypes_1.evaluateSchema, 'evaluate_result'),
            },
        });
        if (!response.output_parsed) {
            throw new common_1.InternalServerErrorException('Failed to parse AI evaluation response');
        }
        return response.output_parsed.score;
    }
};
exports.AiEvaluatorService = AiEvaluatorService;
exports.AiEvaluatorService = AiEvaluatorService = __decorate([
    (0, common_1.Injectable)()
], AiEvaluatorService);
//# sourceMappingURL=ai-evaluator.service.js.map