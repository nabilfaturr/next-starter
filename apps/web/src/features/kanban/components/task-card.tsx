"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Card, CardContent, CardHeader } from "@web/components/ui/card";
import { Badge } from "@web/components/ui/badge";
import { cn } from "@web/lib/utils";
import type { Task } from "../types/kanban";

interface TaskCardProps {
  task: Task;
}

export const TaskCard = ({ task }: TaskCardProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
    data: {
      type: "Task",
      task,
    },
  });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
  };

  const priorityColors = {
    LOW: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    MEDIUM:
      "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
    HIGH: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
    URGENT: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
  };

  if (isDragging) {
    return (
      <Card
        ref={setNodeRef}
        style={style}
        className="opacity-30 border-2 border-primary min-h-[100px]"
      />
    );
  }

  return (
    <Card
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="cursor-grab active:cursor-grabbing hover:border-primary/50 transition-colors group"
    >
      <CardHeader className="p-3 space-y-1">
        <div className="flex items-center justify-between">
          <Badge
            className={cn(
              "text-[10px] px-1.5 py-0 h-4 uppercase",
              priorityColors[task.priority],
            )}
          >
            {task.priority}
          </Badge>
        </div>
        <h4 className="text-sm font-semibold leading-none">{task.title}</h4>
      </CardHeader>
      {task.description && (
        <CardContent className="p-3 pt-0">
          <p className="text-xs text-muted-foreground line-clamp-2">
            {task.description}
          </p>
        </CardContent>
      )}
    </Card>
  );
};
