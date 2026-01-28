import { z } from "zod";

export const createWorkspaceSchema = z.object({
  name: z.string().min(1, "Name is required").max(256),
  imageUrl: z.string().url().optional().or(z.literal("")),
});

export type CreateWorkspaceValues = z.infer<typeof createWorkspaceSchema>;
