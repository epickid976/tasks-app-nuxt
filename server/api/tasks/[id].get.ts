import { z } from "zod";
import {createError, defineEventHandler, getValidatedRouterParams, sendError} from "h3";
import db from "~/lib/db";
import { tasks } from "~/lib/db/schema";
import {eq} from "drizzle-orm";

const IdParamSchema = z.object({
    id: z.coerce.number(),
});
export default defineEventHandler(async (event) => {
    await new Promise(resolve => setTimeout(resolve, 1000));

    const result = await getValidatedRouterParams(event, IdParamSchema.safeParse);

    if (!result.success) {
        return sendError(event, createError({
            statusCode: 422,
            statusMessage: "Invalid ID",
        }));
    }

    const task = await db.query.tasks.findFirst({
        where: eq(tasks.id, result.data.id),
    });

    if (!task) {
        return sendError(event, createError({
            statusCode: 404,
            statusMessage: "Task not found",
        }));
    }

    return task;
});