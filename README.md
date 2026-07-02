# Wobb Frontend Assignment — Influencer Search

A redesigned influencer search app: React 19, TypeScript, Vite, Tailwind CSS v4, and Zustand.

## Getting Started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build (tsc -b && vite build)
npm run lint      # eslint
```

## What changed

### Bugs fixed
- **Search was inconsistent**: `filterProfiles` matched `fullname` case-insensitively but `username` case-sensitively, so e.g. searching "Cristiano" wouldn't find `@cristiano`. Both are now lower-cased before comparing.
- **Engagement rate was wrong**: the detail page multiplied `engagement_rate` (a fraction like `0.0025`) by `10000` instead of `100`, inflating the displayed percentage 100x. It also mislabeled the raw `engagements` count as "Engagements" while showing a *percentage* in that slot. Both stats are now computed and labeled correctly.
- **Duplicated, inconsistent formatting logic**: follower counts were formatted in two different places (`utils/formatters.ts` and a local copy inside `ProfileCard.tsx`) with different rounding rules. Consolidated into a single `formatCount` used everywhere.
- **Stale closure**: `SearchPage` incremented and logged `clickCount` from a stale variable inside a plain callback. This was dead instrumentation with no product value, so it was removed rather than "fixed" — one less piece of unnecessary state.
- **`react-beautiful-dnd` was an unused dependency that breaks `npm install` under React 19** (peer dependency conflict — the library was never actually imported anywhere). Removed it entirely.
- **Cards were accessibility dead-ends**: profile "cards" were `<div onClick>` with no keyboard support, no `role`, no focus styles, and images had no `alt`. Fixed with `role="button"`, `tabIndex`, `onKeyDown` (Enter/Space), visible focus rings, and empty `alt=""` on decorative avatars with accessible labels on the actionable elements instead.
- **Fixed-width card (`w-[700px]`)** made the layout non-responsive. Replaced with a responsive CSS grid.
- **A stray `data-search={searchQuery}` attribute** was being dumped onto every card in the DOM for no functional reason — removed.

### Feature: Select Profile & Add to List
- New Zustand store (`src/store/useListStore.ts`) with the `persist` middleware, storing the list under a single `wobb-selected-profiles` key in `localStorage` — the list survives a page refresh.
- `AddToListButton` is shared between the search card and the profile detail page, so behavior (and duplicate prevention) is identical in both places. Adding an already-selected profile is a no-op; clicking again removes it (toggle).
- A slide-over **List drawer**, opened from the header (with a live count badge), shows every saved profile, lets you jump to its detail page, remove it individually, or clear the whole list. It's a proper dialog: focus moves to the close button on open, `Escape` closes it, and background scroll is locked while it's open.

### React Context → Zustand
The starter didn't actually have a Context implementation to replace (task 3 assumed one), so state management for the list was built directly with Zustand rather than routing through Context first. This also sidesteps the classic Context pitfall of every consumer re-rendering on every list change — components subscribe to just the slice of store state they need (e.g. `AddToListButton` only re-renders when *that profile's* membership changes, not on every add/remove elsewhere in the list).

### Redesign
- Rebuilt the UI around the CSS custom properties already defined in `index.css` (the purple `--accent`, `--text`, `--bg` tokens), which also gives dark mode support for free via `prefers-color-scheme` — no extra work needed.
- Removed a leftover boilerplate rule that pinned the entire app to a fixed `1126px` width — the app is now fully fluid/responsive (verified at 390px mobile and 1280px desktop).
- New component set: platform tabs with icons, a debounced search input with a clear button, a responsive profile grid with an empty state, skeleton loading state on the detail page, and consistent stat cards.
- Small, deliberate micro-interactions (card hover elevation, button press scale, drawer slide-in) — all respect `prefers-reduced-motion`.

### Code quality / structure
```
src/
  components/
    ui/            reusable primitives (Icon, VerifiedBadge)
    features/
      search/      SearchInput, PlatformTabs
      profile/     ProfileCard, ProfileGrid
      list/        AddToListButton, ListDrawer
    Layout.tsx
  store/           useListStore (Zustand)
  hooks/           useDebouncedValue
  pages/           SearchPage, ProfileDetailPage, NotFoundPage
  utils/           formatters, dataHelpers, profileLoader
  types/
```
- Single source of truth for number/percentage formatting.
- `Platform`-driven typing throughout (no stringly-typed platform checks).
- Added a `NotFoundPage` for unmatched routes (there wasn't one before).

### Performance
- `ProfileCard` is wrapped in `React.memo` so unrelated re-renders (search query changes, other cards' list state) don't re-render every card in the grid.
- `AddToListButton` selects only the boolean it needs from the Zustand store (`state.selected.some(...)`), not the whole array, so toggling one profile doesn't re-render unrelated buttons.
- Search input is debounced (200ms) before filtering, and both `extractProfiles` and `filterProfiles` results are memoized with `useMemo`.
- `ProfileDetailPage` is code-split via `React.lazy`/`Suspense` — it's not in the initial bundle since the search page is the entry point.
- Images use `loading="lazy"`.

## Libraries added
- **zustand** — state management for the selected list (per assignment requirement), plus its `persist` middleware for localStorage.
- **clsx** — small utility for conditional class names, used in a few components with variant styling.

## Libraries removed
- **react-beautiful-dnd** — unused, and incompatible with React 19 (breaks `npm install`).

## Assumptions & trade-offs
- The assignment brief mentions "replace React Context with Zustand," but the starter project had no Context implementation to replace — state management was built directly with Zustand.
- Only 5 of the ~30 search results across platforms have matching detail JSON files in `src/assets/data/profiles/`; the rest correctly show the "couldn't load this profile" state, which was treated as expected sample-data behavior rather than a bug.
- The "Your List" panel is a slide-over drawer rather than a dedicated route/page — this keeps the list accessible from anywhere (including mid-search) without losing your place, at the cost of not being deep-linkable. Given the time constraints of the assignment, this felt like the better trade-off.
- `platform` on the detail page comes from a URL query param (`?platform=instagram`) and is trusted after a type cast; if someone hand-edits the URL to an invalid platform, it falls back to `instagram` rather than validating strictly — acceptable for this scope.

## Remaining improvements (given more time)
- E2E/unit tests (e.g. Vitest + React Testing Library for the store's duplicate-prevention logic and the search filter).
- Virtualized list rendering if the dataset grew far beyond ~10-30 profiles per platform.
- Optimistic image loading with a blur-up placeholder, and self-hosting/proxying avatar images (currently loaded directly from the sample data's third-party image CDN).
- Sorting/additional filters (by followers, engagement rate) on the search page.
