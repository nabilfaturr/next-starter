import { db, workspaces, members } from "@repo/db";
import { eq } from "drizzle-orm";
import { nanoid } from "nanoid";

export const addMember = async (
  workspaceId: string,
  userId: string,
  role: "ADMIN" | "MEMBER" = "MEMBER",
) => {
  return await db
    .insert(members)
    .values({
      id: nanoid(),
      userId,
      workspaceId,
      role,
    })
    .returning();
};

export const generateInviteCode = async (workspaceId: string) => {
  const newInviteCode = nanoid(10);
  await db
    .update(workspaces)
    .set({ inviteCode: newInviteCode, updatedAt: new Date() })
    .where(eq(workspaces.id, workspaceId));
  return newInviteCode;
};
