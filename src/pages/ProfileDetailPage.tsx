import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";
import { Icon } from "@/components/ui/Icon";
import { AddToListButton } from "@/components/features/list/AddToListButton";
import type { FullUserProfile, Platform, ProfileDetailResponse } from "@/types";
import { formatCount, formatEngagementRate } from "@/utils/formatters";
import { loadProfileByUsername } from "@/utils/profileLoader";
import { getPlatformLabel } from "@/utils/dataHelpers";

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-[var(--border)] rounded-xl p-3.5 text-left">
      <div className="text-xs text-[var(--text)] mb-1">{label}</div>
      <div className="font-semibold text-[var(--text-h)] text-lg">
        {value}
      </div>
    </div>
  );
}

export function ProfileDetailPage() {
  const { username } = useParams<{ username: string }>();
  const [searchParams] = useSearchParams();
  const platform = (searchParams.get("platform") as Platform) || "instagram";
  const [profileData, setProfileData] = useState<ProfileDetailResponse | null>(
    null
  );
  const [status, setStatus] = useState<"loading" | "loaded">("loading");

  // Note: this page is remounted (via `key={username}`) by the router
  // wrapper whenever the username changes, so state here never needs to
  // be reset imperatively - it starts fresh on every mount.
  useEffect(() => {
    if (!username) return;

    let cancelled = false;
    loadProfileByUsername(username).then((data) => {
      if (cancelled) return;
      setProfileData(data);
      setStatus("loaded");
    });

    return () => {
      cancelled = true;
    };
  }, [username]);

  if (!username) {
    return (
      <Layout>
        <p className="text-[var(--text)]">Invalid profile.</p>
        <Link to="/" className="text-[var(--accent)] underline">
          Back to search
        </Link>
      </Layout>
    );
  }

  if (status === "loading") {
    return (
      <Layout>
        <div className="max-w-2xl mx-auto animate-pulse" aria-busy="true">
          <div className="flex gap-5 items-start">
            <div className="w-24 h-24 rounded-full bg-[var(--code-bg)]" />
            <div className="flex-1 space-y-3 pt-1">
              <div className="h-5 w-40 bg-[var(--code-bg)] rounded" />
              <div className="h-4 w-28 bg-[var(--code-bg)] rounded" />
              <div className="h-4 w-full bg-[var(--code-bg)] rounded" />
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (!profileData) {
    return (
      <Layout title={`@${username}`}>
        <div className="max-w-md">
          <p className="text-[var(--text-h)] font-medium mb-1">
            We couldn't load this profile
          </p>
          <p className="text-sm text-[var(--text)] mb-4">
            @{username} may not have detailed data available.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm text-[var(--accent)] hover:underline"
          >
            <Icon name="arrowLeft" size={14} />
            Back to search
          </Link>
        </div>
      </Layout>
    );
  }

  const user: FullUserProfile = profileData.data.user_profile;

  return (
    <Layout>
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm text-[var(--text)] hover:text-[var(--accent)] mb-5"
      >
        <Icon name="arrowLeft" size={14} />
        Back to search
      </Link>

      <div className="max-w-2xl mx-auto sm:mx-0">
        <div className="flex flex-col sm:flex-row gap-5 items-start text-left">
          <img
            src={user.picture}
            alt=""
            className="w-24 h-24 rounded-full border border-[var(--border)] object-cover shrink-0"
          />
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <h1 className="text-xl font-semibold text-[var(--text-h)]">
                @{user.username}
              </h1>
              <VerifiedBadge verified={user.is_verified} />
            </div>
            <p className="text-[var(--text)]">{user.fullname}</p>
            <p className="text-xs text-[var(--text)]/70 mt-1">
              {getPlatformLabel(platform)}
            </p>

            {user.description && (
              <p className="mt-3 text-sm text-[var(--text-h)]">
                {user.description}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-2 mt-4">
              <AddToListButton profile={user} platform={platform} size="md" />
              {user.url && (
                <a
                  href={user.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-[var(--accent)] hover:underline px-1"
                >
                  View on platform
                  <Icon name="external" size={13} />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
          <StatCard label="Followers" value={formatCount(user.followers)} />
          <StatCard
            label="Engagement rate"
            value={formatEngagementRate(user.engagement_rate)}
          />
          {user.posts_count !== undefined && (
            <StatCard label="Posts" value={formatCount(user.posts_count)} />
          )}
          {user.avg_likes !== undefined && (
            <StatCard
              label="Avg. likes"
              value={formatCount(user.avg_likes)}
            />
          )}
          {user.avg_comments !== undefined && (
            <StatCard
              label="Avg. comments"
              value={formatCount(user.avg_comments)}
            />
          )}
          {user.avg_views !== undefined && user.avg_views > 0 && (
            <StatCard
              label="Avg. views"
              value={formatCount(user.avg_views)}
            />
          )}
          {user.engagements !== undefined && (
            <StatCard
              label="Engagements"
              value={formatCount(user.engagements)}
            />
          )}
        </div>
      </div>
    </Layout>
  );
}
