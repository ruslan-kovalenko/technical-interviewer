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
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuestionAnswerService = void 0;
const common_1 = require("@nestjs/common");
const assessment_service_1 = require("../assessment/assessment.service");
const prisma_service_1 = require("../prisma/prisma.service");
let QuestionAnswerService = class QuestionAnswerService {
    constructor(assessmentService, prisma) {
        this.assessmentService = assessmentService;
        this.prisma = prisma;
    }
    async getQuestionWrapper(assessmentId, score) {
        const questions = await this.assessmentService.getQuestions(assessmentId);
        return await this.getQuestion(assessmentId, questions, score);
    }
    async getQuestions(assessmentId) {
        return await this.assessmentService.getQuestions(assessmentId);
    }
    async isQuestionValid(assessmentId, topic, question, questionIndex) {
        const questions = await this.assessmentService.getQuestions(assessmentId);
        const existingTopic = questions.find((_question) => _question.name === topic);
        if (!existingTopic)
            return false;
        if (!existingTopic?.children[questionIndex])
            return false;
        const _questionIndex = existingTopic.children.findIndex((_q) => _q === question);
        if (_questionIndex === -1)
            return false;
        return true;
    }
    async getQuestion(assessmentId, questions, score) {
        const lastQuestionScored = await this.prisma.score.findFirst({
            where: { assessmentId },
            orderBy: { id: 'desc' },
        });
        if (!lastQuestionScored) {
            return {
                question: questions[0].children[0],
                topic: questions[0].name,
                questionIndex: 0,
            };
        }
        const currentTopicIndex = questions.findIndex((topic) => topic.name === lastQuestionScored.topic);
        const currentTopic = questions[currentTopicIndex];
        if (!currentTopic) {
            return { question: '', topic: '', questionIndex: 0 };
        }
        const nextQuestionIndex = lastQuestionScored.questionIndex + 1;
        const scoreToUse = score ?? lastQuestionScored.score;
        if (scoreToUse >= 70 && nextQuestionIndex < currentTopic.children.length) {
            return {
                question: currentTopic.children[nextQuestionIndex],
                topic: currentTopic.name,
                questionIndex: nextQuestionIndex,
            };
        }
        const nextTopic = questions[currentTopicIndex + 1];
        if (nextTopic) {
            return {
                question: nextTopic.children[0],
                topic: nextTopic.name,
                questionIndex: 0,
            };
        }
        return { question: '', topic: '', questionIndex: 0 };
    }
    async saveScore(topic, score, assessmentId, questionIndex) {
        return await this.prisma.score.create({
            data: {
                topic,
                assessmentId,
                score,
                questionIndex,
            },
        });
    }
};
exports.QuestionAnswerService = QuestionAnswerService;
exports.QuestionAnswerService = QuestionAnswerService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [assessment_service_1.AssessmentService,
        prisma_service_1.PrismaService])
], QuestionAnswerService);
//# sourceMappingURL=question-answer.service.js.map