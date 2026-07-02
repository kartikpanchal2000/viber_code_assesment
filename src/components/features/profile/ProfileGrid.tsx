import type { Platform, UserProfileSummary } from "@/types";
import { ProfileCard } from "./ProfileCard";
import { Icon } from "@/components/ui/Icon";

interface ProfileGridProps {
  profiles: UserProfileSummary[];
  platform: Platform;
}

export function ProfileGrid({ profiles, platform }: ProfileGridProps) {
  if (profiles.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-20 gap-2 border border-dashed border-[var(--border)] rounded-2xl">
        <div className="w-12 h-12 rounded-full bg-[var(--accent-bg)] flex items-center justify-center text-[var(--accent)] mb-1">
          <Icon name="search" size={20} />
        </div>
        <p className="font-medium text-[var(--text-h)]">No profiles found</p>
        <p className="text-sm text-[var(--text)] max-w-xs">
          Try a different search term or switch to another platform.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {profiles.map((profile) => (
        <ProfileCard key={profile.user_id} profile={profile} platform={platform} />
      ))}
    </div>
  );
}
