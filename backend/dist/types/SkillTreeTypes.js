"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.skillTreeSchema = exports.skillTreeNodeSchema = void 0;
const zod_1 = require("zod");
exports.skillTreeNodeSchema = zod_1.z.object({
    name: zod_1.z.string(),
    children: zod_1.z.array(zod_1.z.string()),
});
exports.skillTreeSchema = zod_1.z.object({
    nodes: zod_1.z.array(exports.skillTreeNodeSchema),
});
//# sourceMappingURL=SkillTreeTypes.js.map