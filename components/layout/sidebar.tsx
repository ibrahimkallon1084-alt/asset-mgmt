"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Boxes, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/assets", label: "All Assets", icon: Boxes },
];

export function Sidebar({
  open,
  onClose,
}: {
  open?: boolean;
  onClose?: () => void;
}) {
  const pathname = usePathname();

  const content = (
    <>
      <div className="flex items-center justify-between px-5 py-5">
        <div className="asset-tag text-brass-600 dark:text-brass-300 font-semibold">
          ASSET·REGISTRY
        </div>
        {onClose && (
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="rounded-tag p-1 hover:bg-[rgb(var(--bg-subtle))] md:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>
      <nav className="flex flex-col gap-1 px-3">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              onClick={onClose}
              prefetch={false}
              className={cn(
                "flex items-center gap-3 rounded-tag px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-brass-400/15 text-brass-700 dark:text-brass-300"
                  : "text-[rgb(var(--fg-muted))] hover:bg-[rgb(var(--bg-subtle))] hover:text-[rgb(var(--fg))]",
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          );
        })}
      </nav>
    </>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden w-60 shrink-0 border-r border-[rgb(var(--border))] bg-[rgb(var(--surface))] md:block">
        {content}
      </aside>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div
            className="absolute inset-0 bg-ink-950/50"
            onClick={onClose}
            aria-hidden
          />
          <aside className="absolute left-0 top-0 h-full w-64 bg-[rgb(var(--surface))] shadow-card-dark">
            {content}
          </aside>
        </div>
      )}
    </>
  );
}
