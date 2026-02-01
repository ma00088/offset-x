import { ReactNode } from "react";
import { Header } from "./Header";
import { AIChatbot } from "@/components/chatbot/AIChatbot";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        {children}
      </main>
      <footer className="border-t border-foreground/10 bg-secondary/50">
        <div className="container py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img src="/logo.png" width="30px"/>
              <span className="text-foreground/80 font-medium">
                OffsetX © 2026
              </span>
            </div>
            <p className="text-foreground/60 text-sm text-center">
              OffsetX - Solar Powered Off-Shore MicroAlgae Farm
            </p>
          </div>
        </div>
      </footer>
      <AIChatbot />
    </div>
  );
}
