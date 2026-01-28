"use client";

import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { TaskCard } from "./task-card";
import type { Task, TaskStatus } from "../types/kanban";
import { cn } from "@web/lib/utils";

interface KanbanColumnProps {
  status: TaskStatus;
  tasks: Task[];
  title: string;
}

export const KanbanColumn = ({ status, tasks, title }: KanbanColumnProps) => {
  const { setNodeRef, isOver } = useDroppable({
    id: status,
    data: {
      type: "Column",
      status,
    },
  });

  return (
    <div className="flex flex-col gap-3 min-w-[280px] w-full max-w-[350px]">
      <div className="flex items-center justify-between px-2">
        <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
          {title}
          <span className="ml-2 rounded-full bg-muted px-2 py-0.5 text-xs font-normal">
            {tasks.length}
          </span>
        </h3>
      </div>

      <div
        ref={setNodeRef}
        className={cn(
          "flex flex-1 flex-col gap-3 rounded-lg border-2 border-transparent p-2 transition-colors min-h-[500px]",
          isOver && "bg-accent/50 border-primary/20 border-dashed",
        )}
      >
        <SortableContext
          items={tasks.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </SortableContext>

        {tasks.length === 0 && !isOver && (
          <div className="flex flex-1 items-center justify-center rounded border-2 border-dashed border-muted p-8">
            <p className="text-xs text-muted-foreground italic">No tasks yet</p>
          </div>
        )}
      </div>
    </div>
  );
};
