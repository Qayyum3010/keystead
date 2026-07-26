"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sampleTestSchema = void 0;
exports.validate = validate;
const zod_1 = require("zod");
function validate(schema) {
    return (req, res, next) => {
        try {
            req.body = schema.parse(req.body);
            next();
        }
        catch (err) {
            if (err instanceof zod_1.ZodError) {
                return res.status(400).json({
                    error: "Validation failed",
                    details: err.issues.map((issue) => ({
                        path: issue.path.join("."),
                        message: issue.message,
                    })),
                });
            }
            next(err);
        }
    };
}
// Sample schema used to smoke-test the middleware; safe to delete once
// real route schemas exist in Phase 3+.
exports.sampleTestSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    name: zod_1.z.string().min(1),
});
