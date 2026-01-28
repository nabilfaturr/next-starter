import { cn } from "@web/lib/utils";
import { Toaster } from "sonner";
import { Header } from "./header";

type LayoutProviderProps = {
  children: React.ReactNode;
  className?: string;
  fullWidth?: boolean;
};

export function LayoutProvider({
  children,
  className,
  fullWidth = false,
}: LayoutProviderProps) {
  return (
    <div
      className={cn(
        "min-h-screen",
        !fullWidth && "max-w-7xl mx-auto border-x",
        "p-3",
      )}
    >
      <Header />
      <main className={cn("min-h-[calc(100vh-80px)]", className)}>
        {children}
      </main>
      <Toaster position="top-center" richColors />
    </div>
  );
}
