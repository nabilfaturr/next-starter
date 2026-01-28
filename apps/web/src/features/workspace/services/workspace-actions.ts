"use server";

import { auth } from "@web/features/auth/server";
import { headers } from "next/headers";
import { createWorkspace } from "./workspace-service";
import {
  createWorkspaceSchema,
  type CreateWorkspaceValues,
} from "../types/workspace";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export const createWorkspaceAction = async (values: CreateWorkspaceValues) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    throw new Error("Unauthorized");
  }

  const validatedFields = createWorkspaceSchema.safeParse(values);

  if (!validatedFields.success) {
    throw new Error("Invalid fields");
  }

  const workspace = await createWorkspace(
    session.user.id,
    validatedFields.data,
  );

  if (!workspace) {
    throw new Error("Failed to create workspace");
  }

  revalidatePath("/");
  redirect(`/workspaces/${workspace.id}`);
};
