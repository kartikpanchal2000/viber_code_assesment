import { Icon } from "@/components/ui/Icon";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchInput({
  value,
  onChange,
  placeholder = "Search by username or name...",
}: SearchInputProps) {
  return (
    <div className="relative flex-1">
      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text)] pointer-events-none">
        <Icon name="search" size={17} />
      </span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search influencers"
        className="w-full rounded-full border border-[var(--border)] bg-[var(--bg)] pl-10 pr-9 py-2.5 text-sm text-[var(--text-h)] placeholder:text-[var(--text)]/70 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent transition-shadow"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-[var(--text)] hover:bg-[var(--code-bg)] cursor-pointer"
        >
          <Icon name="x" size={14} />
        </button>
      )}
    </div>
  );
}
