"use server";

import { auth } from "@web/features/auth/server";
import { headers } from "next/headers";
import {
  createTask,
  updateTaskPosition,
  getTasks,
  deleteTask,
} from "../services/task-service";
import { createTaskSchema, type CreateTaskValues } from "../types/kanban";
import { revalidatePath } from "next/cache";

export const createTaskAction = async (
  workspaceId: string,
  values: CreateTaskValues,
) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) throw new Error("Unauthorized");

  const validated = createTaskSchema.parse(values);

  const task = await createTask({
    workspaceId,
    authorId: session.user.id,
    ...validated,
  });

  revalidatePath(`/workspaces/${workspaceId}`);
  return task;
};

export const updateTaskPositionAction = async (
  workspaceId: string,
  taskId: string,
  data: {
    status: "TODO" | "IN_PROGRESS" | "DONE" | "BACKLOG";
    position: number;
  },
) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) throw new Error("Unauthorized");

  const task = await updateTaskPosition(taskId, data);

  revalidatePath(`/workspaces/${workspaceId}`);
  return task;
};

export const getTasksAction = async (workspaceId: string) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) throw new Error("Unauthorized");

  return await getTasks(workspaceId);
};
