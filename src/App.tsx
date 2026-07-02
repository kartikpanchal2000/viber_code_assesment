import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes, useParams } from "react-router-dom";
import { SearchPage } from "@/pages/SearchPage";

// Code-split the detail page: it's only needed once a user drills into a
// profile, so keep it out of the initial bundle.
const ProfileDetailPage = lazy(() =>
  import("@/pages/ProfileDetailPage").then((m) => ({
    default: m.ProfileDetailPage,
  }))
);
const NotFoundPage = lazy(() =>
  import("@/pages/NotFoundPage").then((m) => ({ default: m.NotFoundPage }))
);

function RouteFallback() {
  return (
    <div className="flex items-center justify-center py-24 text-[var(--text)] text-sm">
      Loading…
    </div>
  );
}

// Remount ProfileDetailPage whenever :username changes (via `key`), so its
// internal loading/data state resets naturally instead of being reset
// imperatively inside an effect.
function ProfileDetailRoute() {
  const { username } = useParams<{ username: string }>();
  return <ProfileDetailPage key={username} />;
}

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route path="/profile/:username" element={<ProfileDetailRoute />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
