import { Router } from "express";
import validate from "../../middleware/validate.js";
import { upsertAnalyticsParamsSchema } from "./analytics.validation.js";
import analyticsController from "./analytics.controller.js";

const analyticsRouter = Router();

analyticsRouter.post(
    "/:shortcode",
    validate(upsertAnalyticsParamsSchema, "params"),
    analyticsController.recordClick,
);

export default analyticsRouter;
