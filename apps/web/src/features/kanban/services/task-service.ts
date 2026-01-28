import { db, tasks } from "@repo/db";
import { eq, and, desc, asc, max } from "drizzle-orm";
import { nanoid } from "nanoid";

export const createTask = async (data: {
  workspaceId: string;
  authorId: string;
  title: string;
  description?: string;
  status?: "TODO" | "IN_PROGRESS" | "DONE" | "BACKLOG";
  priority?: "LOW" | "MEDIUM" | "HIGH" | "URGENT";
  assigneeId?: string;
  dueDate?: Date;
}) => {
  const status = data.status || "TODO";

  // Get current max position for this status in this workspace
  const [result] = await db
    .select({ maxPos: max(tasks.position) })
    .from(tasks)
    .where(
      and(eq(tasks.workspaceId, data.workspaceId), eq(tasks.status, status)),
    );

  const nextPosition = (result?.maxPos ?? 0) + 1000;

  const [task] = await db
    .insert(tasks)
    .values({
      id: nanoid(),
      workspaceId: data.workspaceId,
      authorId: data.authorId,
      title: data.title,
      description: data.description,
      status,
      priority: data.priority || "MEDIUM",
      position: nextPosition,
      assigneeId: data.assigneeId,
      dueDate: data.dueDate,
    })
    .returning();

  return task;
};

export const getTasks = async (workspaceId: string) => {
  return await db
    .select()
    .from(tasks)
    .where(eq(tasks.workspaceId, workspaceId))
    .orderBy(asc(tasks.position));
};

export const updateTaskPosition = async (
  taskId: string,
  data: {
    status: "TODO" | "IN_PROGRESS" | "DONE" | "BACKLOG";
    position: number;
  },
) => {
  const [task] = await db
    .update(tasks)
    .set({
      status: data.status,
      position: data.position,
      updatedAt: new Date(),
    })
    .where(eq(tasks.id, taskId))
    .returning();
  return task;
};

export const updateTask = async (
  taskId: string,
  data: Partial<{
    title: string;
    description: string;
    status: "TODO" | "IN_PROGRESS" | "DONE" | "BACKLOG";
    priority: "LOW" | "MEDIUM" | "HIGH" | "URGENT";
    assigneeId: string;
    dueDate: Date;
  }>,
) => {
  const [task] = await db
    .update(tasks)
    .set({
      ...data,
      updatedAt: new Date(),
    })
    .where(eq(tasks.id, taskId))
    .returning();
  return task;
};

export const deleteTask = async (taskId: string) => {
  await db.delete(tasks).where(eq(tasks.id, taskId));
};
