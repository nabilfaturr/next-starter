"use client";

import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
  type DragOverEvent,
  defaultDropAnimationSideEffects,
} from "@dnd-kit/core";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { useState, useMemo } from "react";
import { KanbanColumn } from "./kanban-column";
import { TaskCard } from "./task-card";
import {
  useTasks,
  useUpdateTaskPosition,
  useCreateTask,
} from "../hooks/use-tasks";
import type { Task, TaskStatus } from "../types/kanban";
import { NewTaskDialog } from "./new-task-dialog";

interface KanbanBoardProps {
  workspaceId: string;
}

const COLUMNS: { status: TaskStatus; title: string }[] = [
  { status: "BACKLOG", title: "Backlog" },
  { status: "TODO", title: "To Do" },
  { status: "IN_PROGRESS", title: "In Progress" },
  { status: "DONE", title: "Done" },
];

export const KanbanBoard = ({ workspaceId }: KanbanBoardProps) => {
  const { data: tasks = [], isLoading } = useTasks(workspaceId);
  const moveTaskMutation = useUpdateTaskPosition(workspaceId);
  const createTaskMutation = useCreateTask(workspaceId);

  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const onDragStart = (event: DragStartEvent) => {
    if (event.active.data.current?.type === "Task") {
      setActiveTask(event.active.data.current.task);
    }
  };

  const onDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const isActiveATask = active.data.current?.type === "Task";
    const isOverATask = over.data.current?.type === "Task";

    if (!isActiveATask) return;

    // Dropping a Task over another Task
    if (isActiveATask && isOverATask) {
      const activeTask = tasks.find((t) => t.id === activeId);
      const overTask = tasks.find((t) => t.id === overId);

      if (activeTask && overTask && activeTask.status !== overTask.status) {
        // We'll handle status updates in onDragEnd to keep it simple for now,
        // or can do optimistic reordering here if needed for more complex UX
      }
    }

    // Dropping a Task over a Column
    const isOverAColumn = over.data.current?.type === "Column";
    if (isActiveATask && isOverAColumn) {
      const activeTask = tasks.find((t) => t.id === activeId);
      if (activeTask && activeTask.status !== over.id) {
        // Task is over a different column
      }
    }
  };

  const onDragEnd = (event: DragEndEvent) => {
    setActiveTask(null);
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    const activeTask = tasks.find((t) => t.id === activeId);
    if (!activeTask) return;

    const isOverATask = over.data.current?.type === "Task";
    const isOverAColumn = over.data.current?.type === "Column";

    let newStatus: TaskStatus = activeTask.status;
    let newPosition: number = activeTask.position;

    if (isOverAColumn) {
      newStatus = overId as TaskStatus;
      const tasksInColumn = tasks.filter((t) => t.status === newStatus);
      const maxPos =
        tasksInColumn.length > 0
          ? Math.max(...tasksInColumn.map((t) => t.position))
          : 0;
      newPosition = maxPos + 1000;
    } else if (isOverATask) {
      const overTask = tasks.find((t) => t.id === overId);
      if (overTask) {
        newStatus = overTask.status;

        const tasksInColumn = tasks
          .filter((t) => t.status === newStatus)
          .sort((a, b) => a.position - b.position);
        const overIndex = tasksInColumn.findIndex((t) => t.id === overId);

        if (activeTask.status === overTask.status) {
          // Same column reordering
          const oldIndex = tasksInColumn.findIndex((t) => t.id === activeId);
          const newTasks = arrayMove(tasksInColumn, oldIndex, overIndex);

          // Calculate new position based on neighbors
          const prev = newTasks[overIndex - 1];
          const next = newTasks[overIndex + 1];

          if (!prev && !next) {
            newPosition = 1000;
          } else if (!prev && next) {
            newPosition = next.position / 2;
          } else if (!next && prev) {
            newPosition = prev.position + 1000;
          } else if (prev && next) {
            newPosition = (prev.position + next.position) / 2;
          }
        } else {
          // Different column
          const prev = tasksInColumn[overIndex - 1];
          const next = tasksInColumn[overIndex];

          if (!prev && !next) {
            newPosition = 1000;
          } else if (!prev && next) {
            newPosition = next.position / 2;
          } else if (!next && prev) {
            newPosition = prev.position + 1000;
          } else if (prev && next) {
            newPosition = (prev.position + next.position) / 2;
          }
        }
      }
    }

    if (
      newStatus !== activeTask.status ||
      newPosition !== activeTask.position
    ) {
      moveTaskMutation.mutate({
        taskId: activeId,
        status: newStatus,
        position: newPosition,
      });
    }
  };

  const tasksByStatus = useMemo(() => {
    return COLUMNS.reduce(
      (acc, col) => {
        acc[col.status] = tasks.filter((t) => t.status === col.status);
        return acc;
      },
      {} as Record<TaskStatus, Task[]>,
    );
  }, [tasks]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-12">
        Loading balance...
      </div>
    );
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDragEnd={onDragEnd}
    >
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Tasks</h2>
          <NewTaskDialog
            onSubmit={async (values) => {
              await createTaskMutation.mutateAsync(values);
            }}
            disabled={createTaskMutation.isPending}
          />
        </div>

        <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
          {COLUMNS.map((col) => (
            <KanbanColumn
              key={col.status}
              status={col.status}
              title={col.title}
              tasks={tasksByStatus[col.status]}
            />
          ))}
        </div>
      </div>

      <DragOverlay
        dropAnimation={{
          sideEffects: defaultDropAnimationSideEffects({
            styles: {
              active: {
                opacity: "0.5",
              },
            },
          }),
        }}
      >
        {activeTask ? <TaskCard task={activeTask} /> : null}
      </DragOverlay>
    </DndContext>
  );
};
