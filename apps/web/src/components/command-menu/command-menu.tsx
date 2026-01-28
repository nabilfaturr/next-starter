"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { Laptop, Moon, Search, Sun, LayoutDashboard, Plus } from "lucide-react";

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@web/components/ui/command";
import { useCommandSearch } from "@web/features/search/hooks/use-command-search";

export function CommandMenu() {
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");
  const router = useRouter();
  const { setTheme } = useTheme();

  const { data, isLoading } = useCommandSearch(search);

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const runCommand = React.useCallback((command: () => void) => {
    setOpen(false);
    command();
  }, []);

  return (
    <>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput
          placeholder="Type a command or search..."
          value={search}
          onValueChange={setSearch}
        />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>

          {search.length > 0 && !isLoading && data && (
            <>
              {data.workspaces.length > 0 && (
                <CommandGroup heading="Workspaces">
                  {data.workspaces.map((workspace) => (
                    <CommandItem
                      key={workspace.id}
                      onSelect={() =>
                        runCommand(() =>
                          router.push(`/workspaces/${workspace.id}`),
                        )
                      }
                    >
                      <LayoutDashboard className="mr-2 h-4 w-4" />
                      {workspace.name}
                    </CommandItem>
                  ))}
                </CommandGroup>
              )}
              {data.tasks.length > 0 && (
                <CommandGroup heading="Tasks">
                  {data.tasks.map((task) => (
                    <CommandItem
                      key={task.id}
                      onSelect={() =>
                        runCommand(() =>
                          router.push(`/workspaces/${task.workspaceId}`),
                        )
                      }
                    >
                      <Search className="mr-2 h-4 w-4" />
                      <div className="flex flex-col">
                        <span>{task.title}</span>
                        <span className="text-[10px] text-muted-foreground uppercase">
                          {task.status}
                        </span>
                      </div>
                    </CommandItem>
                  ))}
                </CommandGroup>
              )}
              <CommandSeparator />
            </>
          )}

          <CommandGroup heading="Suggestions">
            <CommandItem
              onSelect={() =>
                runCommand(() => router.push("/workspaces/create"))
              }
            >
              <Plus className="mr-2 h-4 w-4" />
              Create New Workspace
            </CommandItem>
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Settings">
            <CommandItem onSelect={() => runCommand(() => setTheme("light"))}>
              <Sun className="mr-2 h-4 w-4" />
              Light Mode
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => setTheme("dark"))}>
              <Moon className="mr-2 h-4 w-4" />
              Dark Mode
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => setTheme("system"))}>
              <Laptop className="mr-2 h-4 w-4" />
              System Mode
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
