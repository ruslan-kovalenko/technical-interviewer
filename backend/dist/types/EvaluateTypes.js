"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.evaluateSchema = void 0;
const zod_1 = require("zod");
exports.evaluateSchema = zod_1.z.object({
    score: zod_1.z.number().min(0).max(100),
});
//# sourceMappingURL=EvaluateTypes.js.map