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
exports.AssessmentService = void 0;
const common_1 = require("@nestjs/common");
const promises_1 = require("fs/promises");
const path_1 = require("path");
const prisma_service_1 = require("../prisma/prisma.service");
let AssessmentService = class AssessmentService {
    constructor(prisma) {
        this.prisma = prisma;
        this.assessmentQuestions = new Map();
    }
    async getAssessmentById(assessmentId) {
        return this.prisma.assessment.findFirst({ where: { id: assessmentId } });
    }
    async createAssessment(userId, data) {
        const { competence, level, framework } = data;
        const assessment = await this.prisma.assessment.create({
            data: {
                userId,
                frontendFramework: framework,
                level,
                scope: competence,
            },
        });
        const questions = await this.loadQuestionsFromFile(assessment);
        this.assessmentQuestions.set(assessment.id, { questions });
        return assessment;
    }
    async getUser(email) {
        return this.prisma.user.findFirst({ where: { email } });
    }
    getSession(assessmentId) {
        return this.assessmentQuestions.get(assessmentId);
    }
    async getQuestions(assessmentId) {
        const session = this.assessmentQuestions.get(assessmentId);
        if (session) {
            return session.questions;
        }
        const assessment = await this.getAssessmentById(assessmentId);
        if (!assessment) {
            throw new common_1.NotFoundException('Assessment with such ID not found');
        }
        const questions = await this.loadQuestionsFromFile(assessment);
        this.assessmentQuestions.set(assessmentId, { questions });
        return questions;
    }
    async loadQuestionsFromFile(assessment) {
        const { level, scope } = assessment;
        const framework = assessment.frontendFramework
            ? `.${assessment.frontendFramework.toLowerCase()}`
            : '';
        const filename = `${level.toLowerCase()}.${scope.toLowerCase()}${framework}.json`;
        try {
            const filePath = (0, path_1.join)(process.cwd(), 'questions', filename);
            const raw = await (0, promises_1.readFile)(filePath, 'utf-8');
            return JSON.parse(raw);
        }
        catch (e) {
            if (e.code === 'ENOENT') {
                throw new common_1.NotFoundException(`Questions file not found: ${filename}`);
            }
            throw e;
        }
    }
};
exports.AssessmentService = AssessmentService;
exports.AssessmentService = AssessmentService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AssessmentService);
//# sourceMappingURL=assessment.service.js.map