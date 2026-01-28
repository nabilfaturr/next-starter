import { LayoutProvider } from "@web/components/shared/layout-provider";
import { CreateWorkspaceContent } from "./create-workspace-content";

export default function CreateWorkspacePage() {
  return (
    <LayoutProvider>
      <CreateWorkspaceContent />
    </LayoutProvider>
  );
}
