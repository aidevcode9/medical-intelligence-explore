import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock3,
  GraduationCap,
  Search,
  ShieldCheck,
} from "lucide-react";
import { api, type ClinicalCase } from "./api";
import { AppIcon, NotFound, SaveButton, type PageProps } from "./App";
import { Button } from "./components/ui/button";

export function Explore(props: PageProps & { savedOnly?: boolean }) {
  const { data, savedOnly = false } = props;
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All applications");
  const categories = [
    "All applications",
    ...new Set(data.apps.map((app) => app.category)),
  ];
  const filtered = useMemo(
    () =>
      data.apps.filter(
        (app) =>
          (!savedOnly || data.saved.includes(app.id)) &&
          (category === "All applications" || app.category === category) &&
          `${app.name} ${app.summary} ${app.tags.join(" ")}`
            .toLowerCase()
            .includes(query.toLowerCase().trim()),
      ),
    [data, category, query, savedOnly],
  );
  const featured = data.apps.find(
    (app) => app.featured && app.status === "working",
  );
  return (
    <>
      <div className="page-heading">
        <div>
          <h1>
            {savedOnly
              ? "Your saved applications"
              : "Discover your next medical learning tool."}
          </h1>
          <p>
            {savedOnly
              ? "Keep your next learning experience close."
              : "Discover focused tools for the way you learn medicine."}
          </p>
        </div>
        <span className="research-tag">
          <ShieldCheck size={16} />
          Education, thoughtfully explored
        </span>
      </div>
      {!savedOnly && featured && (
        <section className="feature-layout" aria-labelledby="featured-heading">
          <div className="featured-app">
            <div className="feature-top">
              <AppIcon id={featured.id} />
              <span className="badge badge-live">Available now</span>
            </div>
            <h2 id="featured-heading">
              Meet your next
              <br />
              rotation companion.
            </h2>
            <p>
              Practice the moments that matter. Build your reasoning with
              Clinical Rotation Coach, one fictional case at a time.
            </p>
            <Button asChild>
              <Link to={`/apps/${featured.id}`}>
                Explore Clinical Rotation Coach
                <ArrowRight size={17} />
              </Link>
            </Button>
            <div className="feature-facts">
              <span>
                <GraduationCap size={16} />
                Designed for M3 students
              </span>
              <span>
                <Clock3 size={15} />
                4–6 minutes per case
              </span>
            </div>
          </div>
          <aside
            className="learning-preview"
            aria-labelledby="learning-heading"
          >
            <div className="section-title">
              <h2 id="learning-heading">Your learning, in motion</h2>
              <span className="avatar">A</span>
            </div>
            <p>
              Welcome, {data.profile.name}. Your practice and progress, in one
              place.
            </p>
            <div className="progress-caption">
              <strong>
                {data.progress.completed} of {data.progress.total}
              </strong>
              <span>cases completed</span>
            </div>
            <progress
              max={data.progress.total}
              value={data.progress.completed}
              aria-label="Cases completed"
            />
            <p className="rotation-label">
              Current rotation<span>{data.profile.rotation}</span>
            </p>
            <Button asChild variant="outline">
              <Link to="/learning">
                {data.progress.completed
                  ? "Continue your learning"
                  : "Start your learning journey"}
                <ArrowRight size={16} />
              </Link>
            </Button>
            <small>Shared demo profile · progress is saved</small>
          </aside>
        </section>
      )}
      <section aria-labelledby="catalog-heading" className="catalog-section">
        <div className="catalog-heading">
          <div>
            <h2 id="catalog-heading">
              {savedOnly ? "Your library" : "Find your next learning tool"}
            </h2>
            <p>Purpose-built experiences. A clear place to begin.</p>
          </div>
          <label className="search-input">
            <Search size={18} />
            <input
              type="search"
              placeholder="Search applications"
              aria-label="Search applications"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
        </div>
        <div className="filter-row">
          <div className="category-filters" aria-label="Application categories">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "filter active" : "filter"}
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <span className="result-count" aria-live="polite">
            {filtered.length}{" "}
            {filtered.length === 1 ? "application" : "applications"}
          </span>
        </div>
        {filtered.length > 0 ? (
          <div className="app-grid">
            {filtered.map((app) => (
              <article key={app.id} className="app-card">
                <div className="card-top">
                  <AppIcon id={app.id} />
                  <SaveButton {...props} app={app} />
                </div>
                <div className="card-status">
                  <span
                    className={`badge ${app.status === "working" ? "badge-live" : "badge-planned"}`}
                  >
                    {app.status === "working" ? "Available now" : "Planned"}
                  </span>
                  <span>{app.category}</span>
                </div>
                <h3>
                  <Link to={`/apps/${app.id}`}>{app.name}</Link>
                </h3>
                <p>{app.summary}</p>
                <div className="tags">
                  {app.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="card-bottom">
                  <span>
                    {app.status === "working"
                      ? `Version ${app.version}`
                      : "In the research roadmap"}
                  </span>
                  <Link to={`/apps/${app.id}`} aria-label={`View ${app.name}`}>
                    View details
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Bookmark size={30} />
            <h3>
              {savedOnly && !query
                ? "Your library starts here"
                : "No applications found"}
            </h3>
            <p>
              {savedOnly && !query
                ? "Save an application from Explore to return to it later."
                : "Try another search or category."}
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setQuery("");
                setCategory("All applications");
              }}
            >
              Clear filters
            </Button>
            {savedOnly && (
              <Link to="/">
                Browse applications
                <ArrowRight size={16} />
              </Link>
            )}
          </div>
        )}
      </section>
      <div className="education-note">
        <ShieldCheck size={21} />
        <div>
          <strong>A space to learn, with clear boundaries.</strong>
          <p>
            Original fictional scenarios, transparent source metadata, and no
            real patient information. This is a research demo, not a clinical
            decision tool.
          </p>
        </div>
      </div>
    </>
  );
}

export function AppDetail(props: PageProps) {
  const { appId } = useParams();
  const app = props.data.apps.find((item) => item.id === appId);
  if (!app) return <NotFound />;
  return (
    <>
      <Link to="/" className="back-link">
        <ArrowLeft size={16} />
        Back to Explore
      </Link>
      <section className="app-detail-header">
        <AppIcon id={app.id} large />
        <div>
          <span
            className={`badge ${app.status === "working" ? "badge-live" : "badge-planned"}`}
          >
            {app.status === "working" ? "Available now" : "Planned application"}
          </span>
          <h1>{app.name}</h1>
          <p>{app.summary}</p>
        </div>
        <SaveButton {...props} app={app} />
      </section>
      <div className="detail-columns">
        <section>
          <h2>About this application</h2>
          <p className="body-copy">{app.description}</p>
          {app.status === "working" ? (
            <>
              <div className="section-title">
                <h2>Choose a case</h2>
                <span>5 fictional scenarios</span>
              </div>
              <p className="muted">
                Begin anywhere. Your latest score and learning gaps are saved
                after each submission.
              </p>
              <CaseList
                cases={props.data.cases}
                progress={props.data.progress}
              />
            </>
          ) : (
            <div className="planned-panel">
              <h2>A concept for a future phase</h2>
              <p>
                This application is not available yet. Explore the working
                Clinical Rotation Coach while this idea remains in the research
                roadmap.
              </p>
              <Button asChild>
                <Link to="/apps/clinical-rotation-coach">
                  Explore Clinical Rotation Coach
                  <ArrowRight size={16} />
                </Link>
              </Button>
            </div>
          )}
        </section>
        <aside className="metadata-panel">
          <h2>Application details</h2>
          <dl>
            <dt>Publisher</dt>
            <dd>{app.publisher}</dd>
            <dt>Version</dt>
            <dd>{app.version}</dd>
            <dt>Category</dt>
            <dd>{app.category}</dd>
            <dt>Model access</dt>
            <dd>
              {app.status === "working"
                ? "No model API key needed"
                : "Not implemented"}
            </dd>
            <dt>Learning profile</dt>
            <dd>Shared demonstration learner</dd>
          </dl>
          <ShieldCheck size={22} />
          <p>Educational research only. No clinical validation is claimed.</p>
        </aside>
      </div>
    </>
  );
}

export function CaseList({
  cases,
  progress,
}: {
  cases: ClinicalCase[];
  progress: PageProps["data"]["progress"];
}) {
  return (
    <div className="case-list">
      {cases.map((item, index) => {
        const attempt = progress.attempts.find(
          (attempt) => attempt.case_id === item.id,
        );
        return (
          <Link
            key={item.id}
            to={`/coach/${item.id}`}
            className="case-row"
            onClick={() => {
              void api
                .event("case_started", "clinical-rotation-coach")
                .catch(() => undefined);
            }}
          >
            <span className={`case-number ${attempt ? "completed" : ""}`}>
              {attempt ? (
                <CheckCircle2 size={20} />
              ) : (
                String(index + 1).padStart(2, "0")
              )}
            </span>
            <div>
              <span className="case-specialty">{item.specialty}</span>
              <h3>{item.title}</h3>
              <p>{item.objective}</p>
            </div>
            <span className="case-duration">
              {attempt ? `${attempt.score}% · Review` : `${item.minutes} min`}
              <ArrowRight size={17} />
            </span>
          </Link>
        );
      })}
    </div>
  );
}

export function Learning({ data }: PageProps) {
  const { progress } = data;
  const recommended = progress.recommendations.flatMap((id) =>
    data.cases.filter((item) => item.id === id),
  );
  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Make the next step count, {data.profile.name}.</h1>
          <p>Your practice, your progress, and a useful place to go next.</p>
        </div>
        <span className="research-tag">Shared demo learner</span>
      </div>
      <section className="learning-summary">
        <div>
          <h2>Your rotation progress</h2>
          <p>
            {data.profile.stage} · {data.profile.rotation}
          </p>
          <progress
            max={progress.total}
            value={progress.completed}
            aria-label="Overall learning progress"
          />
          <span>
            {progress.completed} of {progress.total} cases completed
          </span>
        </div>
        <div className="score-summary">
          <strong>
            {progress.average_score === null
              ? "—"
              : `${progress.average_score}%`}
          </strong>
          <span>
            {progress.average_score === null
              ? "Complete a case to see your score"
              : "Average of your latest case scores"}
          </span>
        </div>
      </section>
      <div className="detail-columns">
        <section>
          <h2>Recommended next</h2>
          <p className="muted">
            {progress.gaps.length
              ? "Uncompleted cases come first, with your learning gaps used to prioritize practice."
              : progress.completed === progress.total
                ? "All cases completed. Revisit a scenario to reinforce your reasoning."
                : "Start with a short scenario and build from there."}
          </p>
          <CaseList cases={recommended} progress={progress} />
          <h2 className="spaced-heading">All practice cases</h2>
          <CaseList cases={data.cases} progress={progress} />
        </section>
        <aside className="metadata-panel">
          <h2>Focus your practice</h2>
          {progress.gaps.length ? (
            <>
              <p>Topics missed in your latest attempts:</p>
              <ul className="gap-list">
                {progress.gaps.map((gap) => (
                  <li key={gap.skill}>
                    <span>{gap.skill}</span>
                    <strong>
                      {gap.missed} {gap.missed === 1 ? "question" : "questions"}
                    </strong>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p>
              {progress.completed
                ? "No gaps in your latest answers. Revisit a case to reinforce what you learned."
                : "Your knowledge gaps will appear after your first case. They help guide what to practice next."}
            </p>
          )}
          <p className="small-note">
            Scores reflect this demonstration’s answer key, not clinical
            competence. Retaking a case replaces its score in this summary.
          </p>
        </aside>
      </div>
    </>
  );
}
