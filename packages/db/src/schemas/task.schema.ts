import { relations, sql } from "drizzle-orm";
import { sqliteTable, text, integer, index } from "drizzle-orm/sqlite-core";
import { user } from "./auth.schema";
import { workspaces } from "./workspace.schema";

export const tasks = sqliteTable(
  "tasks",
  {
    id: text("id").primaryKey(),
    workspaceId: text("workspace_id")
      .notNull()
      .references(() => workspaces.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    description: text("description"),
    status: text("status", {
      enum: ["TODO", "IN_PROGRESS", "DONE", "BACKLOG"],
    })
      .notNull()
      .default("TODO"),
    priority: text("priority", {
      enum: ["LOW", "MEDIUM", "HIGH", "URGENT"],
    })
      .notNull()
      .default("MEDIUM"),
    position: integer("position").notNull(),
    assigneeId: text("assignee_id").references(() => user.id, {
      onDelete: "set null",
    }),
    authorId: text("author_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    dueDate: integer("due_date", { mode: "timestamp_ms" }),
    createdAt: integer("created_at", { mode: "timestamp_ms" })
      .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
      .notNull(),
    updatedAt: integer("updated_at", { mode: "timestamp_ms" })
      .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    index("tasks_workspaceId_idx").on(table.workspaceId),
    index("tasks_assigneeId_idx").on(table.assigneeId),
    index("tasks_authorId_idx").on(table.authorId),
  ],
);

export const tasksRelations = relations(tasks, ({ one }) => ({
  workspace: one(workspaces, {
    fields: [tasks.workspaceId],
    references: [workspaces.id],
  }),
  assignee: one(user, {
    fields: [tasks.assigneeId],
    references: [user.id],
  }),
  author: one(user, {
    fields: [tasks.authorId],
    references: [user.id],
  }),
}));
