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
exports.AiSkillGeneratorController = void 0;
const ai_skill_generator_service_1 = require("./ai-skill-generator.service");
const common_1 = require("@nestjs/common");
const UserTypes_1 = require("../types/UserTypes");
let AiSkillGeneratorController = class AiSkillGeneratorController {
    constructor(aiSkillGeneratorService) {
        this.aiSkillGeneratorService = aiSkillGeneratorService;
    }
    generateSkillTree(competence, level, framework) {
        const parsed = UserTypes_1.userDataSchema.safeParse({ competence, framework, level });
        if (!parsed.success) {
            throw new common_1.BadRequestException(parsed.error.flatten().fieldErrors);
        }
        return this.aiSkillGeneratorService.generateSkillTree(parsed.data);
    }
};
exports.AiSkillGeneratorController = AiSkillGeneratorController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('competence')),
    __param(1, (0, common_1.Query)('level')),
    __param(2, (0, common_1.Query)('framework')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], AiSkillGeneratorController.prototype, "generateSkillTree", null);
exports.AiSkillGeneratorController = AiSkillGeneratorController = __decorate([
    (0, common_1.Controller)('ai-skill-generator'),
    __metadata("design:paramtypes", [ai_skill_generator_service_1.AiSkillGeneratorService])
], AiSkillGeneratorController);
//# sourceMappingURL=ai-skill-generator.controller.js.map