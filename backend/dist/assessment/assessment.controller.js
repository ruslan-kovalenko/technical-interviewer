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
exports.AssessmentController = void 0;
const common_1 = require("@nestjs/common");
const assessment_service_1 = require("./assessment.service");
const UserTypes_1 = require("../types/UserTypes");
const question_answer_service_1 = require("../question-answer/question-answer.service");
let AssessmentController = class AssessmentController {
    constructor(assessmentService, questionAnswerService) {
        this.assessmentService = assessmentService;
        this.questionAnswerService = questionAnswerService;
    }
    async createAssessment(body) {
        const parsed = UserTypes_1.assessmentSchema.safeParse(body);
        if (!parsed.success) {
            throw new common_1.BadRequestException(parsed.error.flatten().fieldErrors);
        }
        const existingUser = await this.assessmentService.getUser(parsed.data.email);
        if (!existingUser) {
            throw new common_1.NotFoundException('User with this email not found');
        }
        const createdAssessment = await this.assessmentService.createAssessment(existingUser.id, parsed.data);
        return this.questionAnswerService.getQuestionWrapper(createdAssessment.id, null);
    }
};
exports.AssessmentController = AssessmentController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AssessmentController.prototype, "createAssessment", null);
exports.AssessmentController = AssessmentController = __decorate([
    (0, common_1.Controller)('assessment'),
    __metadata("design:paramtypes", [assessment_service_1.AssessmentService,
        question_answer_service_1.QuestionAnswerService])
], AssessmentController);
//# sourceMappingURL=assessment.controller.js.map