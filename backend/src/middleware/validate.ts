import type { RequestHandler } from "express";
import type { z } from "zod";

const validate = (
    schema: z.ZodType,
    source: "body" | "params" | "query" = "body",
): RequestHandler => {
    return (req, _res, next) => {
        const result = schema.safeParse(req[source]);

        if (!result.success) {
            return next(result.error);
        }

        req[source] = result.data;
        next();
    };
};

export default validate;
