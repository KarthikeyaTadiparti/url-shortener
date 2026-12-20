import { db } from "../../config/database.js";
import { sql } from "drizzle-orm";
import { analyticsTable, type Analytics } from "../../schema/analytics.js";
import AppError from "../../utils/appError.js";

class AnalyticsRepository {
    upsertAnalytics = async (urlId: number): Promise<Analytics> => {
        const [result] = await db
            .insert(analyticsTable)
            .values({ url_id: urlId, count: 1 })
            .onConflictDoUpdate({
                target: analyticsTable.url_id,
                set: { count: sql`${analyticsTable.count} + 1`, updated_at: sql`now()` },
            })
            .returning();

        if (!result) {
            throw new AppError("Failed to update analytics", 500);
        }

        return result;
    };
}

export default new AnalyticsRepository();
