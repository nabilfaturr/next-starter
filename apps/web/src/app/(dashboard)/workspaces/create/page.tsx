"use client";

import { CreateWorkspaceForm } from "@web/features/workspace/components/create-workspace-form";
import { createWorkspaceAction } from "@web/features/workspace/services/workspace-actions";
import { toast } from "sonner";
import { useState, useTransition } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@web/components/ui/card";

import { LayoutProvider } from "@web/components/shared/layout-provider";

export default function CreateWorkspacePage() {
  const [isPending, startTransition] = useTransition();

  const onSubmit = (values: any) => {
    startTransition(async () => {
      try {
        await createWorkspaceAction(values);
        toast.success("Workspace created successfully");
      } catch (error) {
        toast.error("Failed to create workspace");
      }
    });
  };

  return (
    <LayoutProvider>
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
    </LayoutProvider>
  );
}
