import {Router} from "express"
import urlRouter from "./modules/urls/urls.routes.js";

const apiRoutes = Router()

apiRoutes.use("/urls", urlRouter);

export default apiRoutes;