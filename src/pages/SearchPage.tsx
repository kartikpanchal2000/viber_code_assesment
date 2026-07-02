import { useMemo, useState } from "react";
import type { Platform } from "@/types";
import { Layout } from "@/components/Layout";
import { PlatformTabs } from "@/components/features/search/PlatformTabs";
import { SearchInput } from "@/components/features/search/SearchInput";
import { ProfileGrid } from "@/components/features/profile/ProfileGrid";
import { extractProfiles, filterProfiles } from "@/utils/dataHelpers";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";

export function SearchPage() {
  const [platform, setPlatform] = useState<Platform>("instagram");
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedQuery = useDebouncedValue(searchQuery, 200);

  // extractProfiles reads static imported JSON, so this is cheap, but we
  // still avoid recomputation on every keystroke since it's an array map.
  const allProfiles = useMemo(() => extractProfiles(platform), [platform]);

  const filtered = useMemo(
    () => filterProfiles(allProfiles, debouncedQuery),
    [allProfiles, debouncedQuery]
  );

  const handlePlatformChange = (p: Platform) => {
    setPlatform(p);
    setSearchQuery("");
  };

  return (
    <Layout
      title="Find creators"
      subtitle="Browse top creators across Instagram, YouTube and TikTok."
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-5">
        <PlatformTabs selected={platform} onChange={handlePlatformChange} />
        <SearchInput value={searchQuery} onChange={setSearchQuery} />
      </div>

      <p className="text-xs text-[var(--text)] mb-4">
        Showing {filtered.length} of {allProfiles.length} creators
      </p>

      <ProfileGrid profiles={filtered} platform={platform} />
    </Layout>
  );
}
