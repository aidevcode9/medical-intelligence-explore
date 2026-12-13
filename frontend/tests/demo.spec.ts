import { test, expect } from "@playwright/test";

test("discover, save, complete a case and restore persistent progress", async ({
  page,
  request,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await request.put("/api/saved-apps/clinical-rotation-coach", {
    data: { saved: false },
  });
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      name: "Discover your next medical learning tool.",
    }),
  ).toBeVisible();
  await page
    .getByRole("searchbox", { name: "Search applications" })
    .fill("Evidence");
  await expect(page.locator(".app-card")).toHaveCount(1);
  await page
    .getByRole("button", { name: "Medical education", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "No applications found" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page.locator(".app-card")).toHaveCount(3);
  await page
    .getByRole("button", { name: "Save Clinical Rotation Coach", exact: true })
    .click();
  await expect(
    page.getByRole("button", {
      name: "Unsave Clinical Rotation Coach",
      exact: true,
    }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("link", { name: "Saved apps", exact: true }).click();
  await expect(page.locator(".app-card")).toHaveCount(1);
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Clinical Rotation Coach", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Clinical Rotation Coach", exact: true })
    .click();
  await expect(page.locator(".case-row")).toHaveCount(5);
  await page.getByRole("link", { name: /A change on the ward/ }).click();
  await expect(
    page.getByRole("button", { name: "Check my reasoning" }),
  ).toBeDisabled();
  await page
    .getByRole("radio", { name: "Wait for routine rounds", exact: true })
    .check();
  await page.getByRole("radio", { name: /State the new confusion/ }).check();
  await page.getByRole("button", { name: "Check my reasoning" }).click();
  await expect(
    page.getByRole("region", { name: "Case results" }),
  ).toContainText("50%");
  await expect(
    page.getByText("A useful learning moment", { exact: true }),
  ).toBeVisible();
  await page.getByRole("link", { name: "View learning progress" }).click();
  await expect(page.locator(".gap-list")).toContainText("Escalation");
  await page.reload();
  await expect(page.locator(".gap-list")).toContainText("Escalation");
  await page.goto("/coach/deterioration");
  await page.getByRole("radio", { name: /Urgently notify/ }).check();
  await page.getByRole("radio", { name: /State the new confusion/ }).check();
  await page.getByRole("button", { name: "Check my reasoning" }).click();
  await expect(
    page.getByRole("region", { name: "Case results" }),
  ).toContainText("100%");
  await page.goto("/learning");
  await expect(page.locator(".metadata-panel")).not.toContainText("Escalation");
  expect(errors).toEqual([]);
});

test("all five cases can be completed and planned apps cannot launch", async ({
  page,
}) => {
  const cases = [
    {
      id: "deterioration",
      options: [/Urgently notify/, /State the new confusion/],
    },
    {
      id: "abdominal-pain",
      options: [/^Appendicitis$/, /Appendicitis is a possibility/],
    },
    { id: "low-glucose", options: [/^Hypoglycemia$/, /Alert the supervisor/] },
    {
      id: "hand-hygiene",
      options: [/Wash with soap/, /Gloves do not replace/],
    },
    {
      id: "consent",
      options: [/Acknowledge the preference/, /Clearly identify/],
    },
  ];
  for (const item of cases) {
    await page.goto(`/coach/${item.id}`);
    for (const option of item.options)
      await page.getByRole("radio", { name: option }).check();
    await page.getByRole("button", { name: "Check my reasoning" }).click();
    await expect(
      page.getByRole("region", { name: "Case results" }),
    ).toContainText("100%");
  }
  await page.goto("/learning");
  await expect(
    page.getByText("5 of 5 cases completed", { exact: true }),
  ).toBeVisible();
  await expect(page.locator(".score-summary")).toContainText("100%");
  for (const id of ["evidence-explorer", "specialty-intelligence"]) {
    await page.goto(`/apps/${id}`);
    await expect(
      page.getByText("Planned application", { exact: true }),
    ).toBeVisible();
    await expect(page.locator(".case-row")).toHaveCount(0);
  }
});

test("desktop and mobile views fit and remain navigable", async ({ page }) => {
  for (const viewport of [
    { width: 1440, height: 1000 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport);
    for (const route of [
      "/",
      "/apps/clinical-rotation-coach",
      "/coach/hand-hygiene",
      "/learning",
    ]) {
      await page.goto(route);
      await expect(page.locator("h1")).toBeVisible();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(overflow, `${route} at ${viewport.width}px`).toBe(false);
      await page.screenshot({
        path: `test-results/${viewport.width}-${route.replaceAll("/", "_") || "home"}.png`,
        fullPage: true,
      });
    }
  }
});

test("loading failure offers a recoverable retry", async ({ page }) => {
  await page.route("**/api/profile", (route) => route.abort());
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Unable to load your workspace" }),
  ).toBeVisible();
  await page.unroute("**/api/profile");
  await page.getByRole("button", { name: "Try again", exact: true }).click();
  await expect(
    page.getByRole("heading", {
      name: "Discover your next medical learning tool.",
    }),
  ).toBeVisible();
});
