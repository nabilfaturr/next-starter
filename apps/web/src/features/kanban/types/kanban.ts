import { z } from "zod";

export const taskStatusEnum = [
  "TODO",
  "IN_PROGRESS",
  "DONE",
  "BACKLOG",
] as const;
export const taskPriorityEnum = ["LOW", "MEDIUM", "HIGH", "URGENT"] as const;

export type TaskStatus = (typeof taskStatusEnum)[number];
export type TaskPriority = (typeof taskPriorityEnum)[number];

export const createTaskSchema = z.object({
  title: z.string().min(1, "Title is required").max(256),
  description: z.string().optional(),
  status: z.enum(taskStatusEnum).default("TODO"),
  priority: z.enum(taskPriorityEnum).default("MEDIUM"),
  assigneeId: z.string().optional(),
  dueDate: z.date().optional(),
});

export type CreateTaskValues = z.infer<typeof createTaskSchema>;

export interface Task {
  id: string;
  workspaceId: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  position: number;
  assigneeId: string | null;
  authorId: string;
  dueDate: Date | null;
  createdAt: Date;
  updatedAt: Date;
}
