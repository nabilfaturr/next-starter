import { getSession } from "@web/features/auth/lib";
import { redirect } from "next/navigation";
import { getWorkspaces } from "@web/features/workspace/services/workspace-service";

export default async function Home() {
  const session = await getSession();

  if (!session) {
    redirect("/auth/sign-in");
  }

  const workspaces = await getWorkspaces(session.user.id);

  if (workspaces.length === 0) {
    redirect("/workspaces/create");
  }

  redirect(`/workspaces/${workspaces[0].id}`);
}
