import AppError from "../../utils/appError.js";
import urlRepository from "../urls/urls.repository.js";
import analyticsRepository from "./analytics.repository.js";

class AnalyticsService {
    recordClick = async (shortcode: string) => {
        const urlId = await urlRepository.findUrlId(shortcode);

        if (!urlId)
            throw new AppError("Url not found", 404);

        const result = await analyticsRepository.upsertAnalytics(urlId);

        return result;
    };
}

export default new AnalyticsService();
