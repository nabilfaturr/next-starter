import { db, workspaces, members } from "@repo/db";
import { eq, and } from "drizzle-orm";
import { nanoid } from "nanoid";

export const createWorkspace = async (
  userId: string,
  data: { name: string; imageUrl?: string | null },
) => {
  const workspaceId = nanoid();
  const inviteCode = nanoid(10);

  return await db.transaction(async (tx) => {
    const [workspace] = await tx
      .insert(workspaces)
      .values({
        id: workspaceId,
        name: data.name,
        imageUrl: data.imageUrl || null,
        inviteCode,
      })
      .returning();

    if (!workspace) {
      throw new Error("Failed to create workspace");
    }

    await tx.insert(members).values({
      id: nanoid(),
      userId,
      workspaceId: workspace.id,
      role: "ADMIN",
    });

    return workspace;
  });
};

export const getWorkspaces = async (userId: string) => {
  return await db
    .select({
      id: workspaces.id,
      name: workspaces.name,
      imageUrl: workspaces.imageUrl,
    })
    .from(workspaces)
    .innerJoin(members, eq(members.workspaceId, workspaces.id))
    .where(eq(members.userId, userId));
};

export const getWorkspaceById = async (workspaceId: string) => {
  const [workspace] = await db
    .select()
    .from(workspaces)
    .where(eq(workspaces.id, workspaceId))
    .limit(1);
  return workspace;
};

export const getWorkspaceMember = async (
  userId: string,
  workspaceId: string,
) => {
  const [member] = await db
    .select()
    .from(members)
    .where(
      and(eq(members.userId, userId), eq(members.workspaceId, workspaceId)),
    )
    .limit(1);
  return member;
};
