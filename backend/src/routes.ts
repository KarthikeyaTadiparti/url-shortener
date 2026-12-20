import {Router} from "express"
import urlRouter from "./modules/urls/urls.routes.js";
import analyticsRouter from "./modules/analytics/analytics.routes.js";

const apiRoutes = Router()

apiRoutes.use("/urls", urlRouter);
apiRoutes.use("/analytics", analyticsRouter);

export default apiRoutes;