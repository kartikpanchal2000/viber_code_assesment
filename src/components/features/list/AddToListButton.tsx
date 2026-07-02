import { useCallback } from "react";
import type { MouseEvent } from "react";
import type { Platform, UserProfileSummary } from "@/types";
import { useListStore } from "@/store/useListStore";
import { Icon } from "@/components/ui/Icon";
import { clsx } from "clsx";

interface AddToListButtonProps {
  profile: UserProfileSummary;
  platform: Platform;
  size?: "sm" | "md";
  /** Stop the click from bubbling up (e.g. to a card's own onClick/navigate) */
  stopPropagation?: boolean;
}

export function AddToListButton({
  profile,
  platform,
  size = "sm",
  stopPropagation = true,
}: AddToListButtonProps) {
  // Select primitives individually so this component only re-renders when
  // *this profile's* selected state actually changes, not on every list change.
  const selected = useListStore((state) =>
    state.selected.some((p) => p.user_id === profile.user_id)
  );
  const toggleProfile = useListStore((state) => state.toggleProfile);

  const handleClick = useCallback(
    (e: MouseEvent<HTMLButtonElement>) => {
      if (stopPropagation) e.stopPropagation();
      toggleProfile(profile, platform);
    },
    [profile, platform, toggleProfile, stopPropagation]
  );

  const isSmall = size === "sm";

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={selected}
      aria-label={
        selected
          ? `Remove @${profile.username} from your list`
          : `Add @${profile.username} to your list`
      }
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full font-medium transition-all duration-150 border cursor-pointer",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2",
        isSmall ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm",
        selected
          ? "bg-[var(--accent-bg)] border-[var(--accent-border)] text-[var(--accent)] hover:bg-[var(--accent-border)]/20"
          : "bg-[var(--accent)] border-[var(--accent)] text-white hover:opacity-90 active:scale-95"
      )}
    >
      <Icon name={selected ? "check" : "plus"} size={isSmall ? 14 : 16} />
      {selected ? "Added" : "Add to List"}
    </button>
  );
}
