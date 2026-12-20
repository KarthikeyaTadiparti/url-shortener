import { Router } from "express";
import urlController from "./urls.controller.js";
import { createUrlSchema, redirectUrlParamsSchema } from "./urls.validation.js";
import validate from "../../middleware/validate.js";

const urlRouter = Router();

urlRouter.post("/", validate(createUrlSchema), urlController.createUrl);

export const redirectRouter = Router();

redirectRouter.get(
    "/:shortcode",
    validate(redirectUrlParamsSchema, "params"),
    urlController.redirectUrl,
);

export default urlRouter;
