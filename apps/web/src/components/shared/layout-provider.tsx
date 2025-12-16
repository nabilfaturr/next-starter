import { cn } from "@web/lib/utils";
import { Toaster } from "sonner";
import { Header } from "./header";

type LayoutProviderProps = {
  children: React.ReactNode;
  className?: string;
};

export function LayoutProvider({ children, className }: LayoutProviderProps) {
  return (
    <div className="min-h-screen max-w-2xl mx-auto border border-x p-3">
      <Header />
      <main className={cn("min-h-screen", className)}>{children}</main>
      <Toaster position="top-center" richColors />
    </div>
  );
}
