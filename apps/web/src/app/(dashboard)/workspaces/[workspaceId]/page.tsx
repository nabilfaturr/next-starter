import { getWorkspaceById } from "@web/features/workspace/services/workspace-service";
import { notFound } from "next/navigation";
import { KanbanBoard } from "@web/features/kanban/components/kanban-board";

interface WorkspacePageProps {
  params: Promise<{
    workspaceId: string;
  }>;
}

export default async function WorkspacePage({ params }: WorkspacePageProps) {
  const { workspaceId } = await params;
  const workspace = await getWorkspaceById(workspaceId);

  if (!workspace) {
    notFound();
  }

  return (
    <div className="space-y-6 pt-2">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight">{workspace.name}</h1>
        <p className="text-muted-foreground">
          Manage your tasks and projects in this workspace.
        </p>
      </div>

      <KanbanBoard workspaceId={workspaceId} />
    </div>
  );
}
