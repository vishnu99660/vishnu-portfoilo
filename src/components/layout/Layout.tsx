import { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { MobileNav } from "./MobileNav";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Sidebar />
      <MobileNav />
      <main className="min-h-screen pt-20 pb-16">
        <div className="max-w-6xl mx-auto px-6 md:px-10 lg:px-14">
          {children}
        </div>
      </main>
    </div>
  );
}
