import { memo, useCallback } from "react";
import type { KeyboardEvent } from "react";
import { useNavigate } from "react-router-dom";
import type { Platform, UserProfileSummary } from "@/types";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";
import { AddToListButton } from "@/components/features/list/AddToListButton";
import { Icon } from "@/components/ui/Icon";
import { formatCount, formatEngagementRate } from "@/utils/formatters";

interface ProfileCardProps {
  profile: UserProfileSummary;
  platform: Platform;
}

const platformIcon: Record<Platform, "instagram" | "youtube" | "tiktok"> = {
  instagram: "instagram",
  youtube: "youtube",
  tiktok: "tiktok",
};

function ProfileCardImpl({ profile, platform }: ProfileCardProps) {
  const navigate = useNavigate();

  const goToProfile = useCallback(() => {
    navigate(`/profile/${profile.username}?platform=${platform}`);
  }, [navigate, profile.username, platform]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        goToProfile();
      }
    },
    [goToProfile]
  );

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={goToProfile}
      onKeyDown={handleKeyDown}
      aria-label={`View profile of @${profile.username}, ${profile.fullname}`}
      className="group relative flex flex-col gap-3 p-4 rounded-2xl border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent-border)] hover:shadow-[var(--shadow)] cursor-pointer transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] animate-[riseIn_240ms_ease-out]"
    >
      <div className="flex items-start gap-3">
        <div className="relative shrink-0">
          <img
            src={profile.picture}
            alt=""
            loading="lazy"
            className="w-14 h-14 rounded-full object-cover border border-[var(--border)]"
          />
          <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[var(--bg)] border border-[var(--border)] flex items-center justify-center text-[var(--text-h)]">
            <Icon name={platformIcon[platform]} size={11} />
          </span>
        </div>

        <div className="min-w-0 flex-1 text-left">
          <div className="flex items-center gap-1 min-w-0">
            <span className="font-semibold text-[var(--text-h)] truncate">
              @{profile.username}
            </span>
            <VerifiedBadge verified={profile.is_verified} />
          </div>
          <div className="text-sm text-[var(--text)] truncate">
            {profile.fullname}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 text-xs text-[var(--text)]">
        <span>
          <strong className="text-[var(--text-h)] font-semibold">
            {formatCount(profile.followers)}
          </strong>{" "}
          followers
        </span>
        {profile.engagement_rate !== undefined && (
          <span>
            <strong className="text-[var(--text-h)] font-semibold">
              {formatEngagementRate(profile.engagement_rate)}
            </strong>{" "}
            engagement
          </span>
        )}
      </div>

      <div className="pt-1">
        <AddToListButton profile={profile} platform={platform} />
      </div>
    </div>
  );
}

// Avoid re-rendering every card in the grid when unrelated state
// (e.g. the search query, or another card's list membership) changes.
export const ProfileCard = memo(ProfileCardImpl);
