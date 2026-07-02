import { Icon } from "@/components/ui/Icon";

interface VerifiedBadgeProps {
  verified: boolean;
}

export function VerifiedBadge({ verified }: VerifiedBadgeProps) {
  if (!verified) return null;
  return (
    <span
      className="text-[var(--accent)] inline-flex shrink-0"
      role="img"
      aria-label="Verified account"
      title="Verified account"
    >
      <Icon name="verified" size={14} />
    </span>
  );
}
