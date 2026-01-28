import Link from "next/link";
import { Heading } from "./heading";
import { ThemeToggle } from "./theme-toggle";
import { getSession } from "@web/features/auth/lib";
import { SignOutButton } from "@web/features/auth/components/sign-out.button";
import { Button } from "../ui/button";
import { WorkspaceSwitcher } from "@web/features/workspace/components/workspace-switcher";
import { getWorkspaces } from "@web/features/workspace/services/workspace-service";

export async function Header() {
  const session = await getSession();
  const workspaces = session ? await getWorkspaces(session.user.id) : [];

  return (
    <header className="sticky top-0 z-10 w-full p-4">
      <div className="flex justify-between items-center p-3 bg-background/80 backdrop-blur-md border rounded-lg max-w-7xl mx-auto">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="cursor-pointer hover:underline transition-all mr-4"
          >
            <Heading level={2} variant="mono">
              StackTask
            </Heading>
          </Link>
          {session && workspaces.length > 0 && (
            <WorkspaceSwitcher workspaces={workspaces} />
          )}
        </div>
        <div className="flex items-center gap-2">
          {session ? (
            <SignOutButton />
          ) : (
            <Button asChild>
              <Link href={"/auth/sign-up"}>Sign Up</Link>
            </Button>
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
