"use client";

import { Menu, Moon, Sun, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme-provider";
import { signOut } from "@/lib/actions/auth";

export function Topbar({
  userEmail,
  onMenuClick,
}: {
  userEmail: string | null;
  onMenuClick: () => void;
}) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="flex h-16 items-center justify-between border-b border-[rgb(var(--border))] bg-[rgb(var(--surface))] px-4 md:px-6">
      <button
        onClick={onMenuClick}
        aria-label="Open menu"
        className="rounded-tag p-2 hover:bg-[rgb(var(--bg-subtle))] md:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>
      <div className="ml-auto flex items-center gap-2">
        <button
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
          className="rounded-tag p-2 hover:bg-[rgb(var(--bg-subtle))]"
        >
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
        {userEmail && (
          <span className="hidden text-sm text-[rgb(var(--fg-muted))] sm:inline">
            {userEmail}
          </span>
        )}
        <form action={signOut}>
          <Button type="submit" variant="outline" size="sm" aria-label="Sign out">
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Sign out</span>
          </Button>
        </form>
      </div>
    </header>
  );
}
