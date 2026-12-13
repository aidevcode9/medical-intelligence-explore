import { useCallback, useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  Compass,
  FlaskConical,
  Layers3,
} from "lucide-react";
import {
  api,
  type Application,
  type ClinicalCase,
  type Profile,
  type Progress,
} from "./api";
import { Button } from "./components/ui/button";
import { Explore, AppDetail, Learning } from "./pages";
import { CaseSession } from "./CaseSession";

export type AppData = {
  apps: Application[];
  cases: ClinicalCase[];
  profile: Profile;
  progress: Progress;
  saved: string[];
};
export type PageProps = {
  data: AppData;
  refresh: () => Promise<void>;
  toggleSave: (id: string) => Promise<void>;
  saving: string | null;
};
type LoadState =
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "ready"; data: AppData };

export function App() {
  const [state, setState] = useState<LoadState>({ kind: "loading" });
  const [saving, setSaving] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  const location = useLocation();
  const refresh = useCallback(async () => {
    const [apps, cases, profile, progress, saved] = await Promise.all([
      api.apps(),
      api.cases(),
      api.profile(),
      api.progress(),
      api.saved(),
    ]);
    setState({
      kind: "ready",
      data: { apps, cases, profile, progress, saved },
    });
  }, []);
  useEffect(() => {
    void refresh().catch((error: unknown) => {
      setState({
        kind: "error",
        message:
          error instanceof Error
            ? error.message
            : "Could not load the application.",
      });
    });
  }, [refresh]);
  useEffect(() => {
    window.scrollTo(0, 0);
    setNotice("");
  }, [location.pathname]);

  async function toggleSave(id: string) {
    if (state.kind !== "ready" || saving) return;
    setSaving(id);
    try {
      const isSaved = !state.data.saved.includes(id);
      const saved = await api.save(id, isSaved);
      setState((previous) =>
        previous.kind === "ready"
          ? { kind: "ready", data: { ...previous.data, saved } }
          : previous,
      );
      setNotice(
        isSaved
          ? "Application saved to your library."
          : "Application removed from your library.",
      );
      if (isSaved) void api.event("app_saved", id).catch(() => undefined);
    } catch (error) {
      setNotice(
        error instanceof Error ? error.message : "Could not save application.",
      );
    } finally {
      setSaving(null);
    }
  }

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="site-header">
        <Link
          to="/"
          className="brand"
          aria-label="Medical Intelligence Explore home"
        >
          <span className="brand-symbol">
            <Activity size={23} strokeWidth={1.7} />
          </span>
          <span>
            Medical Intelligence<span className="brand-sub">Explore</span>
          </span>
        </Link>
        <nav aria-label="Main navigation">
          <NavLink to="/" end>
            <Compass size={18} />
            Explore
          </NavLink>
          <NavLink to="/learning">
            <BookOpen size={18} />
            My learning
          </NavLink>
          <NavLink to="/saved">
            <Bookmark size={18} />
            Saved apps
          </NavLink>
        </nav>
        <div className="profile-chip">
          <span className="avatar">A</span>
          <span>
            Alex<span>Demo learner</span>
          </span>
        </div>
      </header>
      <main id="main" className="main-container" tabIndex={-1}>
        {state.kind === "loading" && (
          <div className="loading-state" role="status">
            <Activity />
            Loading your learning workspace…
          </div>
        )}
        {state.kind === "error" && (
          <div className="empty-state" role="alert">
            <h1>Unable to load your workspace</h1>
            <p>{state.message}</p>
            <Button
              onClick={() => {
                setState({ kind: "loading" });
                void refresh().catch((error: unknown) =>
                  setState({ kind: "error", message: String(error) }),
                );
              }}
            >
              Try again
            </Button>
          </div>
        )}
        {state.kind === "ready" && (
          <Routes>
            <Route
              path="/"
              element={
                <Explore
                  {...{ data: state.data, refresh, toggleSave, saving }}
                />
              }
            />
            <Route
              path="/saved"
              element={
                <Explore
                  {...{ data: state.data, refresh, toggleSave, saving }}
                  savedOnly
                />
              }
            />
            <Route
              path="/apps/:appId"
              element={
                <AppDetail
                  {...{ data: state.data, refresh, toggleSave, saving }}
                />
              }
            />
            <Route
              path="/learning"
              element={
                <Learning
                  {...{ data: state.data, refresh, toggleSave, saving }}
                />
              }
            />
            <Route
              path="/coach/:caseId"
              element={
                <CaseSession
                  key={location.pathname}
                  data={state.data}
                  refresh={refresh}
                />
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        )}
        <p className="save-notice" role="status" aria-live="polite">
          {notice}
        </p>
      </main>
      <footer className="site-footer">
        <span>
          <FlaskConical size={15} />
          Independent research demonstration
        </span>
        <span>Fictional cases. Educational use only.</span>
        <span>Not affiliated with Medscape or Internet Brands.</span>
      </footer>
    </>
  );
}

export function NotFound() {
  return (
    <div className="empty-state">
      <h1>This page is not available</h1>
      <p>Find an application or continue learning from your workspace.</p>
      <Button asChild>
        <Link to="/">
          Return to Explore
          <ArrowRight size={16} />
        </Link>
      </Button>
    </div>
  );
}

export function AppIcon({
  id,
  large = false,
}: {
  id: string;
  large?: boolean;
}) {
  const Icon =
    id === "clinical-rotation-coach"
      ? Activity
      : id === "evidence-explorer"
        ? BookOpen
        : Layers3;
  return (
    <span className={`app-icon ${id} ${large ? "app-icon-large" : ""}`}>
      <Icon strokeWidth={1.5} />
    </span>
  );
}

export function SaveButton({
  app,
  data,
  toggleSave,
  saving,
}: Pick<PageProps, "data" | "toggleSave" | "saving"> & { app: Application }) {
  const saved = data.saved.includes(app.id);
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={`${saved ? "Unsave" : "Save"} ${app.name}`}
      aria-pressed={saved}
      disabled={saving !== null}
      onClick={() => void toggleSave(app.id)}
    >
      {saved ? <Check size={18} /> : <Bookmark size={18} />}
    </Button>
  );
}
