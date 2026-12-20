import AppError from "../../utils/appError.js";
import encodeShortCode from "../../utils/encodeShortCode.js";
import urlRepository from "./urls.repository.js";

class UrlService {
    async createUrl(originalUrl: string) {
        //get the id
        const id = await urlRepository.getNextId();

        //generate code
        const shortcode = encodeShortCode(id);

        //insert url
        const createdUrl = await urlRepository.insertUrl(id, originalUrl, shortcode);

        return createdUrl;
    }

    async fetchOriginalUrl(shortcode: string) {
        const originalUrl = await urlRepository.findOriginalUrl(shortcode);

        if (!originalUrl) {
            throw new AppError("Short URL not found", 404);
        }

        return originalUrl;
    }
}

export default new UrlService();
