"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuestionAnswerController = void 0;
const ai_evaluator_service_1 = require("./ai-evaluator.service");
const common_1 = require("@nestjs/common");
const question_answer_service_1 = require("./question-answer.service");
const UserTypes_1 = require("../types/UserTypes");
let QuestionAnswerController = class QuestionAnswerController {
    constructor(questionAnswerService, aiEvaluatorService) {
        this.questionAnswerService = questionAnswerService;
        this.aiEvaluatorService = aiEvaluatorService;
    }
    async getQuestion(assessmentId) {
        const parsed = UserTypes_1.questionRequestSchema.safeParse({ assessmentId });
        if (!parsed.success) {
            throw new common_1.BadRequestException(parsed.error.flatten().fieldErrors);
        }
        return this.questionAnswerService.getQuestionWrapper(parsed.data.assessmentId, null);
    }
    async provideAnswer(body) {
        const parsed = UserTypes_1.answerDataSchema.safeParse(body);
        if (!parsed.success) {
            throw new common_1.BadRequestException(parsed.error.flatten().fieldErrors);
        }
        const { answer, question, questionIndex, assessmentId, topic } = parsed.data;
        const isQuestionValid = await this.questionAnswerService.isQuestionValid(assessmentId, topic, question, questionIndex);
        if (!isQuestionValid) {
            throw new common_1.NotFoundException('The question you provided not found');
        }
        const currentQuestion = await this.questionAnswerService.getQuestionWrapper(assessmentId, null);
        if (!currentQuestion.question) {
            throw new common_1.ConflictException('Assessment is already completed');
        }
        if (currentQuestion.topic !== topic || currentQuestion.questionIndex !== questionIndex) {
            throw new common_1.ConflictException('This question has already been answered or is not current');
        }
        const evaluatedScore = await this.aiEvaluatorService.evaluateAnswer(question, answer);
        await this.questionAnswerService.saveScore(topic, evaluatedScore, assessmentId, questionIndex);
        return this.questionAnswerService.getQuestionWrapper(assessmentId, evaluatedScore);
    }
};
exports.QuestionAnswerController = QuestionAnswerController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('assessmentId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], QuestionAnswerController.prototype, "getQuestion", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], QuestionAnswerController.prototype, "provideAnswer", null);
exports.QuestionAnswerController = QuestionAnswerController = __decorate([
    (0, common_1.Controller)('question-answer'),
    __metadata("design:paramtypes", [question_answer_service_1.QuestionAnswerService,
        ai_evaluator_service_1.AiEvaluatorService])
], QuestionAnswerController);
//# sourceMappingURL=question-answer.controller.js.map