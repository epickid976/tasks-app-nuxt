// server/api/tasks/[id].delete.ts
import { z } from "zod"
import { createError, defineEventHandler, getValidatedRouterParams, sendError } from "h3"
import db from "~/lib/db"
import { tasks } from "~/lib/db/schema"
import { eq } from "drizzle-orm"

const IdParamSchema = z.object({
  id: z.coerce.number().int().positive(),
})

export default defineEventHandler(async (event) => {
  // optional: simulate latency
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // keep your safeParse pattern
  const result = await getValidatedRouterParams(event, IdParamSchema.safeParse)
  if (!result.success) {
    return sendError(
      event,
      createError({ statusCode: 422, statusMessage: "Invalid ID" })
    )
  }

  const id = result.data.id

  // fetch first (SQLite has no .returning() on delete)
  const task = await db.query.tasks.findFirst({
    where: eq(tasks.id, id),
  })

  if (!task) {
    return sendError(
      event,
      createError({ statusCode: 404, statusMessage: "Task not found" })
    )
  }

  // delete it
  await db.delete(tasks).where(eq(tasks.id, id))

  // return the deleted row (or { success: true } if you prefer)
  return task
})