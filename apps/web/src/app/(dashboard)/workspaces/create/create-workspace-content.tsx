"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@web/components/ui/card";
import { CreateWorkspaceForm } from "@web/features/workspace/components/create-workspace-form";
import { createWorkspaceAction } from "@web/features/workspace/services/workspace-actions";
import type { CreateWorkspaceValues } from "@web/features/workspace/types/workspace";

export function CreateWorkspaceContent() {
  const [isPending, startTransition] = useTransition();

  const onSubmit = (values: CreateWorkspaceValues) => {
    startTransition(async () => {
      try {
        await createWorkspaceAction(values);
        toast.success("Workspace created successfully");
      } catch {
        toast.error("Failed to create workspace");
      }
    });
  };

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Create Workspace</CardTitle>
          <CardDescription>
            Create a new workspace to start managing your projects.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CreateWorkspaceForm onSubmit={onSubmit} disabled={isPending} />
        </CardContent>
      </Card>
    </div>
  );
}
