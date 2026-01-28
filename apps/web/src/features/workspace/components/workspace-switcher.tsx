"use client";

import { useRouter, useParams } from "next/navigation";
import { Plus } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@web/components/ui/dropdown-menu";
import { Button } from "@web/components/ui/button";

interface WorkspaceSwitcherProps {
  workspaces: {
    id: string;
    name: string;
    imageUrl?: string | null;
  }[];
}

export const WorkspaceSwitcher = ({ workspaces }: WorkspaceSwitcherProps) => {
  const router = useRouter();
  const { workspaceId } = useParams();

  const activeWorkspace = workspaces.find((w) => w.id === workspaceId);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="w-full justify-between">
          <span className="truncate">
            {activeWorkspace?.name || "Select Workspace"}
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-[200px]">
        {workspaces.map((workspace) => (
          <DropdownMenuItem
            key={workspace.id}
            onClick={() => router.push(`/workspaces/${workspace.id}`)}
          >
            {workspace.name}
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => router.push("/workspaces/create")}>
          <Plus className="mr-2 h-4 w-4" />
          Create Workspace
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
