import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useListStore } from "@/store/useListStore";
import { Icon } from "@/components/ui/Icon";
import { formatCount } from "@/utils/formatters";
import { getPlatformLabel } from "@/utils/dataHelpers";

interface ListDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function ListDrawer({ open, onClose }: ListDrawerProps) {
  const selected = useListStore((state) => state.selected);
  const removeProfile = useListStore((state) => state.removeProfile);
  const clearAll = useListStore((state) => state.clearAll);
  const navigate = useNavigate();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Close on Escape, focus the close button when opened (a11y basics)
  useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close list panel"
        onClick={onClose}
        className="absolute inset-0 bg-black/40 backdrop-blur-[1px] animate-[fadeIn_150ms_ease-out]"
      />

      {/* Panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Your selected list"
        className="relative h-full w-full max-w-sm bg-[var(--bg)] border-l border-[var(--border)] shadow-2xl flex flex-col animate-[slideIn_200ms_ease-out]"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border)]">
          <div>
            <h2 className="text-base font-semibold text-[var(--text-h)]">
              Your list
            </h2>
            <p className="text-xs text-[var(--text)]">
              {selected.length} profile{selected.length === 1 ? "" : "s"}{" "}
              saved
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-2 rounded-full hover:bg-[var(--code-bg)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <Icon name="x" size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-3">
          {selected.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-6 gap-2">
              <div className="w-12 h-12 rounded-full bg-[var(--accent-bg)] flex items-center justify-center text-[var(--accent)] mb-1">
                <Icon name="list" size={22} />
              </div>
              <p className="text-sm font-medium text-[var(--text-h)]">
                No profiles yet
              </p>
              <p className="text-xs text-[var(--text)] max-w-[220px]">
                Tap "Add to List" on any profile to save it here. Your list
                is kept on this device.
              </p>
            </div>
          ) : (
            <ul className="flex flex-col gap-1.5">
              {selected.map((profile) => (
                <li
                  key={profile.user_id}
                  className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[var(--code-bg)] group"
                >
                  <img
                    src={profile.picture}
                    alt=""
                    className="w-10 h-10 rounded-full object-cover border border-[var(--border)] shrink-0"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate(
                        `/profile/${profile.username}?platform=${profile.platform}`
                      );
                    }}
                    className="flex-1 min-w-0 text-left cursor-pointer"
                  >
                    <div className="text-sm font-medium text-[var(--text-h)] truncate">
                      @{profile.username}
                    </div>
                    <div className="text-xs text-[var(--text)] truncate">
                      {getPlatformLabel(profile.platform)} ·{" "}
                      {formatCount(profile.followers)} followers
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => removeProfile(profile.user_id)}
                    aria-label={`Remove @${profile.username} from your list`}
                    className="p-2 rounded-full text-[var(--text)] hover:text-red-500 hover:bg-red-500/10 cursor-pointer opacity-60 group-hover:opacity-100 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    <Icon name="trash" size={16} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {selected.length > 0 && (
          <div className="border-t border-[var(--border)] p-3">
            <button
              type="button"
              onClick={clearAll}
              className="w-full text-center text-xs font-medium text-[var(--text)] hover:text-red-500 py-2 rounded-lg hover:bg-red-500/5 cursor-pointer"
            >
              Clear all
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
