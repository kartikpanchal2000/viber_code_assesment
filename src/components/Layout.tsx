import { type ReactNode, useState } from "react";
import { Link } from "react-router-dom";
import { useListStore } from "@/store/useListStore";
import { Icon } from "@/components/ui/Icon";
import { ListDrawer } from "@/components/features/list/ListDrawer";

interface LayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
}

export function Layout({ children, title, subtitle }: LayoutProps) {
  const [listOpen, setListOpen] = useState(false);
  const count = useListStore((state) => state.selected.length);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)]">
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-2 text-[var(--text-h)] font-semibold text-lg tracking-tight shrink-0"
          >
            <span className="w-7 h-7 rounded-lg bg-[var(--accent)] text-white flex items-center justify-center text-sm font-bold">
              W
            </span>
            <span className="hidden xs:inline">Wobb</span>
          </Link>

          <button
            type="button"
            onClick={() => setListOpen(true)}
            className="relative inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[var(--border)] text-sm font-medium text-[var(--text-h)] hover:border-[var(--accent-border)] hover:bg-[var(--accent-bg)] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            aria-label={`Open your list, ${count} profile${count === 1 ? "" : "s"} saved`}
          >
            <Icon name="list" size={16} />
            <span className="hidden sm:inline">Your List</span>
            {count > 0 && (
              <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-[var(--accent)] text-white text-[11px] font-semibold leading-none">
                {count}
              </span>
            )}
          </button>
        </div>
      </header>

      {(title || subtitle) && (
        <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 pt-8 pb-2 text-left">
          {title && (
            <h1 className="text-2xl sm:text-3xl font-semibold text-[var(--text-h)] tracking-tight">
              {title}
            </h1>
          )}
          {subtitle && (
            <p className="text-sm text-[var(--text)] mt-1.5">{subtitle}</p>
          )}
        </div>
      )}

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-6">
        {children}
      </main>

      <ListDrawer open={listOpen} onClose={() => setListOpen(false)} />
    </div>
  );
}
