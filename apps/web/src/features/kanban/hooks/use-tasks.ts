import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getTasksAction,
  createTaskAction,
  updateTaskPositionAction,
} from "../services/task-actions";
import type { CreateTaskValues, Task, TaskStatus } from "../types/kanban";
import { toast } from "sonner";

export const useTasks = (workspaceId: string) => {
  return useQuery({
    queryKey: ["tasks", workspaceId],
    queryFn: () => getTasksAction(workspaceId),
  });
};

export const useCreateTask = (workspaceId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (values: CreateTaskValues) =>
      createTaskAction(workspaceId, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks", workspaceId] });
      toast.success("Task created");
    },
    onError: () => {
      toast.error("Failed to create task");
    },
  });
};

export const useUpdateTaskPosition = (workspaceId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      taskId,
      status,
      position,
    }: {
      taskId: string;
      status: TaskStatus;
      position: number;
    }) => updateTaskPositionAction(workspaceId, taskId, { status, position }),
    onMutate: async ({ taskId, status, position }) => {
      await queryClient.cancelQueries({ queryKey: ["tasks", workspaceId] });
      const previousTasks = queryClient.getQueryData<Task[]>([
        "tasks",
        workspaceId,
      ]);

      if (previousTasks) {
        queryClient.setQueryData<Task[]>(["tasks", workspaceId], (old) => {
          if (!old) return [];
          const task = old.find((t) => t.id === taskId);
          if (!task) return old;

          const others = old.filter((t) => t.id !== taskId);
          const updatedTask = { ...task, status, position };

          return [...others, updatedTask].sort(
            (a, b) => a.position - b.position,
          );
        });
      }

      return { previousTasks };
    },
    onError: (err, variables, context) => {
      if (context?.previousTasks) {
        queryClient.setQueryData(["tasks", workspaceId], context.previousTasks);
      }
      toast.error("Failed to move task");
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks", workspaceId] });
    },
  });
};
