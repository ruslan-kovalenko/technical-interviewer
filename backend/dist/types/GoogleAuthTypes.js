"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerGoogleUserSchema = void 0;
const zod_1 = require("zod");
exports.registerGoogleUserSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    name: zod_1.z.string().min(1),
});
//# sourceMappingURL=GoogleAuthTypes.js.map