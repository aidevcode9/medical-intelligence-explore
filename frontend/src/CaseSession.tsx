import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  ExternalLink,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { api, type Result } from "./api";
import { NotFound, type AppData } from "./App";
import { Button } from "./components/ui/button";

export function CaseSession({
  data,
  refresh,
}: {
  data: AppData;
  refresh: () => Promise<void>;
}) {
  const { caseId } = useParams();
  const clinicalCase = data.cases.find((item) => item.id === caseId);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<Result | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [syncWarning, setSyncWarning] = useState("");
  if (!clinicalCase) return <NotFound />;
  const activeCase = clinicalCase;
  const answered = activeCase.questions.filter(
    (question) => answers[question.id] !== undefined,
  ).length;
  const nextId = data.progress.recommendations.find(
    (id) => id !== activeCase.id,
  );

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (pending || result || answered !== activeCase.questions.length) return;
    setPending(true);
    setError("");
    try {
      const nextResult = await api.submit(activeCase.id, answers);
      setResult(nextResult);
      try {
        await refresh();
      } catch {
        setSyncWarning(
          "Your answers were saved. Reload My learning to refresh the summary.",
        );
      }
      window.requestAnimationFrame(() =>
        document.getElementById("case-result")?.focus(),
      );
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Could not save your answers. Please try again.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="case-workspace">
      <Link to="/apps/clinical-rotation-coach" className="back-link">
        <ArrowLeft size={16} />
        All Clinical Rotation Coach cases
      </Link>
      <div className="case-page-heading">
        <span className="badge">{activeCase.specialty}</span>
        <span>
          <Clock3 size={15} />
          {activeCase.minutes} min · {activeCase.questions.length} questions
        </span>
      </div>
      <h1>{activeCase.title}</h1>
      <p className="case-objective">{activeCase.objective}</p>
      <div className="case-context">
        <h2>The scenario</h2>
        <p>{activeCase.scenario}</p>
        <span>Fictional educational scenario · no real patient data</span>
      </div>
      {result && (
        <section
          className="result-panel"
          id="case-result"
          tabIndex={-1}
          aria-label="Case results"
        >
          <CheckCircle2 size={30} />
          <div>
            <h2>Practice complete. Keep the reasoning.</h2>
            <p>
              Your score: <strong>{result.score}%</strong> ·{" "}
              {result.feedback.filter((item) => item.correct).length} of{" "}
              {result.feedback.length} correct
            </p>
            <p>
              Saved to the demo learner profile. Review each explanation below.
            </p>
          </div>
        </section>
      )}
      <form onSubmit={(event) => void submit(event)}>
        {activeCase.questions.map((question, index) => {
          const feedback = result?.feedback.find(
            (item) => item.question_id === question.id,
          );
          return (
            <fieldset
              key={question.id}
              className="question-block"
              disabled={pending || result !== null}
            >
              <legend>
                <span>Question {index + 1}</span>
                {question.prompt}
              </legend>
              <div className="answer-options">
                {question.options.map((option, optionIndex) => (
                  <label
                    key={option}
                    className={`answer-option ${answers[question.id] === optionIndex ? "selected" : ""} ${feedback && feedback.answer === optionIndex ? "correct-option" : ""}`}
                  >
                    <input
                      type="radio"
                      name={question.id}
                      value={optionIndex}
                      checked={answers[question.id] === optionIndex}
                      onChange={() =>
                        setAnswers((previous) => ({
                          ...previous,
                          [question.id]: optionIndex,
                        }))
                      }
                    />
                    <span>{option}</span>
                    {feedback?.answer === optionIndex && (
                      <CheckCircle2 size={19} />
                    )}
                  </label>
                ))}
              </div>
              {feedback && (
                <div
                  className={`answer-explanation ${feedback.correct ? "is-correct" : "is-incorrect"}`}
                >
                  <h3>
                    {feedback.correct ? (
                      <CheckCircle2 size={18} />
                    ) : (
                      <XCircle size={18} />
                    )}
                    {feedback.correct
                      ? "Your reasoning is on track"
                      : "A useful learning moment"}
                  </h3>
                  <p>{feedback.explanation}</p>
                  <span>Practice topic: {feedback.skill}</span>
                </div>
              )}
            </fieldset>
          );
        })}
        {error && (
          <p role="alert" className="error-message">
            {error}
          </p>
        )}
        {syncWarning && <p role="status">{syncWarning}</p>}
        {!result ? (
          <div className="submit-row">
            <span>
              {answered} of {activeCase.questions.length} answered
            </span>
            <Button
              type="submit"
              disabled={pending || answered !== activeCase.questions.length}
            >
              {pending ? "Saving your answers…" : "Check my reasoning"}
              <ArrowRight size={16} />
            </Button>
          </div>
        ) : (
          <div className="result-actions">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setAnswers({});
                setResult(null);
                setSyncWarning("");
              }}
            >
              <RotateCcw size={16} />
              Practice again
            </Button>
            <Button asChild>
              <Link to={nextId ? `/coach/${nextId}` : "/learning"}>
                {nextId ? "Next recommended case" : "View my learning"}
                <ArrowRight size={16} />
              </Link>
            </Button>
            <Link to="/learning">View learning progress</Link>
          </div>
        )}
      </form>
      <section className="source-section">
        <h2>Further reading & source context</h2>
        <p>
          These verified references support the teaching concepts. The scenarios
          and questions are original and have not been clinically validated.
        </p>
        {activeCase.sources.map((source) => (
          <a
            href={source.url}
            key={source.url}
            target="_blank"
            rel="noreferrer"
          >
            <span>
              <strong>{source.title}</strong>
              <small>
                {source.publisher} · Link and concept checked{" "}
                {source.verified_on}
              </small>
            </span>
            <ExternalLink size={17} />
          </a>
        ))}
      </section>
    </div>
  );
}
