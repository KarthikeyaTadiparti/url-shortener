import type { ErrorRequestHandler } from "express";
import type { Request, Response, NextFunction } from "express";
import AppError from "../utils/appError.js";
import { ZodError } from "zod";

const errorHandler: ErrorRequestHandler = (
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    // Response has already started
    if (res.headersSent) {
        return next(err);
    }

    if (err instanceof AppError) {
        // Operational error
        req.log.warn({ err, statusCode: err.statusCode }, "Operational error");

        return res.status(err.statusCode).json({
            success: false,
            message: err.message,
            requestId: req.id,
        });
    }

    if (err instanceof ZodError) {
        // Validation error
        req.log.warn(
            {
                statusCode: 400,
                errors: err.issues.map((issue) => ({
                    field: issue.path.join("."),
                    message: issue.message,
                })),
            },
            "Request validation failed",
        );

        return res.status(400).json({
            success: false,
            message: "Validation failed",
            errors: err.issues.map((issue) => ({
                field: issue.path.join("."),
                message: issue.message,
            })),
        });
    }

    // Errors from express.json(), such as broken JSON
    if ("status" in err && typeof err.status === "number" && err.status >= 400 && err.status < 500) {
        req.log.warn({ err, statusCode: err.status }, "Bad request");

        return res.status(err.status).json({
            success: false,
            message: "Invalid request body",
            requestId: req.id,
        });
    }

    // Unexpected programming or system error
    req.log.error({ err }, "Unexpected application error");

    // Send safe response
    return res.status(500).json({
        success: false,
        message: "Internal server error",
        requestId: req.id,
    });
};

export default errorHandler;
