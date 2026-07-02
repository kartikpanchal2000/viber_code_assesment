import type { Platform } from "@/types";
import { PLATFORMS, getPlatformLabel } from "@/utils/dataHelpers";
import { Icon } from "@/components/ui/Icon";
import { clsx } from "clsx";

interface PlatformTabsProps {
  selected: Platform;
  onChange: (platform: Platform) => void;
}

const platformIcon: Record<Platform, "instagram" | "youtube" | "tiktok"> = {
  instagram: "instagram",
  youtube: "youtube",
  tiktok: "tiktok",
};

export function PlatformTabs({ selected, onChange }: PlatformTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter by platform"
      className="inline-flex items-center gap-1 p-1 rounded-full bg-[var(--code-bg)] border border-[var(--border)]"
    >
      {PLATFORMS.map((p) => {
        const isSelected = selected === p;
        return (
          <button
            key={p}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onChange(p)}
            className={clsx(
              "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
              isSelected
                ? "bg-[var(--bg)] text-[var(--text-h)] shadow-sm"
                : "text-[var(--text)] hover:text-[var(--text-h)]"
            )}
          >
            <Icon name={platformIcon[p]} size={15} />
            {getPlatformLabel(p)}
          </button>
        );
      })}
    </div>
  );
}
