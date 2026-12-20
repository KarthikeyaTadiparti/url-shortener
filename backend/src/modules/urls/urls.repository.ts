import { eq, sql } from "drizzle-orm";
import { db } from "../../config/database.js";
import { urlsTable } from "../../schema/urls.js";
import AppError from "../../utils/appError.js";

class UrlRepository {
    async getNextId(): Promise<number> {
        const result = await db.execute<{ id: string }>(sql`SELECT nextval('urls_id_seq') AS id`);
        const [row] = result.rows;

        if (!row) {
            throw new AppError("Failed to generate URL id", 500);
        }

        return Number(row.id);
    }

    async insertUrl(id: number, url: string, shortcode: string) {
        const [createdUrl] = await db
            .insert(urlsTable)
            .values({
                id,
                original_url: url,
                short_code: shortcode,
            })
            .returning();

        if (!createdUrl) {
            throw new AppError("Failed to create URL", 500);
        }

        return createdUrl;
    }

    async findOriginalUrl(shortcode: string): Promise<string | undefined> {
        const [result] = await db
            .select({ originalUrl: urlsTable.original_url })
            .from(urlsTable)
            .where(eq(urlsTable.short_code, shortcode));

        return result?.originalUrl;
    }

    async findUrlId(shortcode: string): Promise<number | undefined> {
        const [url] = await db.select().from(urlsTable).where(eq(urlsTable.short_code, shortcode));

        return url?.id;
    }
}

export default new UrlRepository();
