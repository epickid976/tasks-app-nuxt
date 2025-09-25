import {createError, defineEventHandler, getValidatedRouterParams, readValidatedBody, sendError} from "h3";
import {InsertTasksSchema, PatchTasksSchema} from "~/lib/db/schema";
import db from "~/lib/db";
import {eq} from "drizzle-orm";
import {tasks} from "~/lib/db/schema";
import {z} from "zod";

const IdParamSchema = z.object({
    id: z.coerce.number(),
});


export default defineEventHandler(async (event) => {
    const wait = new Promise((resolve) => setTimeout(resolve, 2000));


    const { id } = await getValidatedRouterParams(event, IdParamSchema.parse)
    const patch = await readValidatedBody(event, PatchTasksSchema.parse)

    if (Object.keys(patch).length === 0) {
        return sendError(event, createError({ statusCode: 400, statusMessage: "No fields to update" }))
    }

    const [updated] = await db
        .update(tasks)
        .set({ ...patch, updatedAt: Date.now() })
        .where(eq(tasks.id, id))
        .returning()

    if (!updated) {
        return sendError(event, createError({ statusCode: 404, statusMessage: "Task not found" }))
    }

    return updated
});