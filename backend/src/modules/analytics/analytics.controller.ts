import type { RequestHandler } from "express";
import analyticsService from "./analytics.service.js";

class AnalyticsController {
    recordClick: RequestHandler<{ shortcode: string }> = async (req, res) => {
        const { shortcode } = req.params;

        const analytics = await analyticsService.recordClick(shortcode);

        return res
            .status(200)
            .json({ success: true, message: "Analytics updated Successfully", data: analytics });
    };
}

export default new AnalyticsController();
