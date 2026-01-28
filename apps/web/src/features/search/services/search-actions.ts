"use server";

import { auth } from "@web/features/auth/server";
import { headers } from "next/headers";
import { searchGlobal } from "./search-service";

export const searchGlobalAction = async (query: string) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) throw new Error("Unauthorized");

  return await searchGlobal(session.user.id, query);
};
