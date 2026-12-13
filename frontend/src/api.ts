import { z } from "zod";

export const appSchema = z.object({
  id: z.string(),
  name: z.string(),
  category: z.string(),
  status: z.enum(["working", "planned"]),
  summary: z.string(),
  description: z.string(),
  version: z.string(),
  publisher: z.string(),
  featured: z.boolean(),
  tags: z.array(z.string()),
});
export type Application = z.infer<typeof appSchema>;

const sourceSchema = z.object({
  title: z.string(),
  publisher: z.string(),
  url: z.string().url(),
  verified_on: z.string(),
});
export const caseSchema = z.object({
  id: z.string(),
  title: z.string(),
  specialty: z.string(),
  minutes: z.number(),
  objective: z.string(),
  scenario: z.string(),
  sources: z.array(sourceSchema),
  questions: z.array(
    z.object({
      id: z.string(),
      prompt: z.string(),
      options: z.array(z.string()),
      skill: z.string(),
    }),
  ),
});
export type ClinicalCase = z.infer<typeof caseSchema>;

export const progressSchema = z.object({
  completed: z.number(),
  total: z.number(),
  average_score: z.number().nullable(),
  attempts: z.array(
    z.object({
      case_id: z.string(),
      score: z.number(),
      created_at: z.string(),
    }),
  ),
  gaps: z.array(z.object({ skill: z.string(), missed: z.number() })),
  recommendations: z.array(z.string()),
});
export type Progress = z.infer<typeof progressSchema>;
export const profileSchema = z.object({
  id: z.string(),
  name: z.string(),
  stage: z.string(),
  rotation: z.string(),
  shared_demo: z.boolean(),
});
export type Profile = z.infer<typeof profileSchema>;

const resultSchema = z.object({
  attempt_id: z.number(),
  score: z.number(),
  feedback: z.array(
    z.object({
      question_id: z.string(),
      correct: z.boolean(),
      selected: z.number(),
      answer: z.number(),
      explanation: z.string(),
      skill: z.string(),
    }),
  ),
});
export type Result = z.infer<typeof resultSchema>;

export async function request<T>(
  path: string,
  schema: z.ZodType<T>,
  init?: RequestInit,
): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`/api${path}`, init);
  } catch {
    throw new Error(
      "The learning service is unavailable. Check the backend and try again.",
    );
  }
  if (!response.ok) {
    if (response.status === 404)
      throw new Error("This item could not be found. Return to Explore.");
    throw new Error("Your change could not be saved. Please try again.");
  }
  const data: unknown = await response.json();
  const parsed = schema.safeParse(data);
  if (!parsed.success)
    throw new Error(
      "The service returned an unexpected response. Please try again.",
    );
  return parsed.data;
}

export const api = {
  apps: () => request("/apps", z.array(appSchema)),
  cases: () => request("/cases", z.array(caseSchema)),
  case: (id: string) => request(`/cases/${encodeURIComponent(id)}`, caseSchema),
  profile: () => request("/profile", profileSchema),
  progress: () => request("/progress", progressSchema),
  saved: () => request("/saved-apps", z.array(z.string())),
  save: (id: string, saved: boolean) =>
    request(
      `/saved-apps/${encodeURIComponent(id)}`,
      z.array(z.string()),
      json("PUT", { saved }),
    ),
  submit: (id: string, answers: Record<string, number>) =>
    request(
      `/cases/${encodeURIComponent(id)}/answers`,
      resultSchema,
      json("POST", { answers }),
    ),
  event: (name: "app_opened" | "case_started" | "app_saved", appId: string) =>
    request(
      "/events",
      z.object({ recorded: z.boolean() }),
      json("POST", { name, app_id: appId }),
    ),
};

function json(method: string, body: unknown): RequestInit {
  return {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  };
}
