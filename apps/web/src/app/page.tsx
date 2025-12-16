import Link from "next/link";
import { Button } from "@web/components/ui/button";
import { LayoutProvider } from "@web/components/shared/layout-provider";
import { Session } from "@web/components/shared/session-card";
import { getSession } from "@web/features/auth/lib";
import { SignOutButton } from "@web/features/auth/components/sign-out.button";
import { ThemeToggle } from "@web/components/shared/theme-toggle";

export const NABIL_GITHUB_URL = "https://github.com/nabilfaturr/next-starter";

export default async function Home() {
  const session = await getSession();

  return (
    <LayoutProvider className="p-3">
      <h1>Hello World!</h1>
    </LayoutProvider>
  );
}
