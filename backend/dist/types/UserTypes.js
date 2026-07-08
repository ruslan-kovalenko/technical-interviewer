"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.questionRequestSchema = exports.answerDataSchema = exports.assessmentSchema = exports.userDataSchema = exports.Level = exports.FrontendFamework = exports.Competence = void 0;
const zod_1 = require("zod");
var Competence;
(function (Competence) {
    Competence["Fullstack"] = "Fullstack";
    Competence["Frontend"] = "Frontend";
    Competence["Backend"] = "Backend";
})(Competence || (exports.Competence = Competence = {}));
var FrontendFamework;
(function (FrontendFamework) {
    FrontendFamework["React"] = "React";
    FrontendFamework["Vue"] = "Vue";
    FrontendFamework["Angular"] = "Angular";
})(FrontendFamework || (exports.FrontendFamework = FrontendFamework = {}));
var Level;
(function (Level) {
    Level["Junior"] = "Junior";
    Level["Middle"] = "Middle";
    Level["Senior"] = "Senior";
})(Level || (exports.Level = Level = {}));
const frameworkSchema = zod_1.z.preprocess((value) => (value === '' || value === null || value === undefined ? undefined : value), zod_1.z.nativeEnum(FrontendFamework).optional());
const competenceLevelSchema = zod_1.z.object({
    competence: zod_1.z.nativeEnum(Competence),
    framework: frameworkSchema,
    level: zod_1.z.nativeEnum(Level),
});
const withFrameworkCompetenceRules = (schema) => schema.refine((data) => data.competence !== Competence.Backend || data.framework === undefined, {
    message: 'Framework must not be specified for Backend competence',
    path: ['framework'],
});
exports.userDataSchema = withFrameworkCompetenceRules(competenceLevelSchema);
exports.assessmentSchema = withFrameworkCompetenceRules(competenceLevelSchema.extend({
    email: zod_1.z.string().email(),
}));
exports.answerDataSchema = zod_1.z.object({
    assessmentId: zod_1.z.number().int().positive(),
    topic: zod_1.z.string().min(1),
    questionIndex: zod_1.z.number().int().max(3),
    question: zod_1.z.string(),
    answer: zod_1.z.string(),
});
exports.questionRequestSchema = zod_1.z.object({
    assessmentId: zod_1.z.coerce.number().int().positive(),
});
//# sourceMappingURL=UserTypes.js.map