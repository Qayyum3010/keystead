import type { Request, Response, NextFunction } from "express";
import { z, ZodError, type ZodType } from "zod";

export function validate(schema: ZodType) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      req.body = schema.parse(req.body);
      next();
    } catch (err) {
      if (err instanceof ZodError) {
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
export const sampleTestSchema = z.object({
  email: z.string().email(),
  name: z.string().min(1),
});
