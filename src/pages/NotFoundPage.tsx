import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";

export function NotFoundPage() {
  return (
    <Layout>
      <div className="text-center py-16">
        <p className="text-2xl font-semibold text-[var(--text-h)] mb-2">
          Page not found
        </p>
        <p className="text-sm text-[var(--text)] mb-5">
          The page you're looking for doesn't exist.
        </p>
        <Link to="/" className="text-[var(--accent)] hover:underline text-sm">
          Back to search
        </Link>
      </div>
    </Layout>
  );
}
