"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const app_controller_1 = require("./app.controller");
const ai_skill_generator_module_1 = require("./ai-skill-generator/ai-skill-generator.module");
const google_auth_module_1 = require("./google-auth/google-auth.module");
const prisma_module_1 = require("./prisma/prisma.module");
const assessment_module_1 = require("./assessment/assessment.module");
const question_answer_module_1 = require("./question-answer/question-answer.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        controllers: [app_controller_1.AppController],
        imports: [prisma_module_1.PrismaModule, ai_skill_generator_module_1.AiSkillGeneratorModule, google_auth_module_1.GoogleAuthModule, assessment_module_1.AssessmentModule, question_answer_module_1.QuestionAnswerModule],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map