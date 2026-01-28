import { db, tasks, workspaces, members } from "@repo/db";
import { eq, and, like, or } from "drizzle-orm";

export const searchGlobal = async (userId: string, query: string) => {
  if (!query) return { tasks: [], workspaces: [] };

  const searchQuery = `%${query}%`;

  // Search workspaces where user is a member
  const matchedWorkspaces = await db
    .select({
      id: workspaces.id,
      name: workspaces.name,
    })
    .from(workspaces)
    .innerJoin(members, eq(members.workspaceId, workspaces.id))
    .where(and(eq(members.userId, userId), like(workspaces.name, searchQuery)))
    .limit(5);

  // Search tasks in workspaces where user is a member
  const matchedTasks = await db
    .select({
      id: tasks.id,
      title: tasks.title,
      workspaceId: tasks.workspaceId,
      status: tasks.status,
    })
    .from(tasks)
    .innerJoin(members, eq(members.workspaceId, tasks.workspaceId))
    .where(
      and(
        eq(members.userId, userId),
        or(
          like(tasks.title, searchQuery),
          like(tasks.description, searchQuery),
        ),
      ),
    )
    .limit(10);

  return {
    workspaces: matchedWorkspaces,
    tasks: matchedTasks,
  };
};
