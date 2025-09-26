import { Button } from "./ui/button";
import { ArrowLeft, Users, Menu, Settings } from "lucide-react";

interface AdminLayoutProps {
  children: React.ReactNode;
  onBackToMenu: () => void;
}

export function AdminLayout({ children, onBackToMenu }: AdminLayoutProps) {
  return (
    <div className="min-h-screen bg-muted/30">
      <header className="bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={onBackToMenu}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Menu
              </Button>
              <div className="h-6 w-px bg-border" />
              <h1 className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Lumière Admin
              </h1>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Users className="h-4 w-4" />
              <span>Restaurant Management</span>
            </div>
          </div>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
}