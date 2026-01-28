import { redirect } from "next/navigation";
import { auth } from "@web/features/auth/server";
import { getWorkspaceMember } from "@web/features/workspace/services/workspace-service";
import { headers } from "next/headers";
import { LayoutProvider } from "@web/components/shared/layout-provider";

interface WorkspaceLayoutProps {
  children: React.ReactNode;
  params: Promise<{
    workspaceId: string;
  }>;
}

export default async function WorkspaceLayout({
  children,
  params,
}: WorkspaceLayoutProps) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/auth/sign-in");
  }

  const { workspaceId } = await params;

  const member = await getWorkspaceMember(session.user.id, workspaceId);

  if (!member) {
    redirect("/");
  }

  return <LayoutProvider fullWidth>{children}</LayoutProvider>;
}
