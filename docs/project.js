"use strict";

const projectUrl = new URL(document.currentScript.dataset.projectPage, location.href);
const foundationLessonFiles = [
  "foundations-environment", "variables-input-output", "operators-conditions", "loops",
  "functions", "arrays-strings", "problem-solving-pseudocode-flowchart", "debugging-testing",
  "cpp-java-side-by-side", "atm-case-study", "practice-bank", "final-project-student-management",
  "ai-self-learning-guide"
];
const structureLessonIds = ["big-o", "array-list", "stack-queue", "hash", "tree", "heap-graph", "sort-search", "du-an"];

function projectStepId(key) {
  return "step-" + key;
}

function projectLink(url, vi, en) {
  const link = setCourseText(courseNode("a"), vi, en);
  link.href = courseLink(url);
  return link;
}

function projectStep(key, overview = false) {
  const [vi, en] = schoolProject[key];
  const step = courseNode(overview ? "li" : "aside", undefined, "project-step");
  step.id = overview ? projectStepId(key) : "project-milestone-" + key;
  const title = setCourseText(courseNode(overview ? "h3" : "h4"), vi[0], en[0]);
  if (!overview) step.append(setCourseText(courseNode("p", undefined, "project-label"), "Dự án xuyên suốt", "Course project"));
  const test = courseNode("p", undefined, "project-test");
  test.append(setCourseText(courseNode("strong"), "Tự kiểm tra", "Acceptance check"), courseNode("br"), coursePair(vi[2], en[2]));
  step.append(title, setCourseText(courseNode("p"), vi[1], en[1]), test);
  if (overview) {
    const file = foundationLessonFiles[Number(key) - 1];
    const lesson = file
      ? new URL("docs/lap-trinh-can-ban/lessons/lesson-" + key + "-" + file + ".html", projectUrl)
      : new URL("docs/cau-truc-du-lieu/index.html#" + key, projectUrl);
    step.append(projectLink(lesson, "Mở bài liên quan", "Open the related lesson"));
  } else {
    const details = new URL(projectUrl);
    details.hash = projectStepId(key);
    step.append(projectLink(details, "Xem mốc này trong dự án", "See this milestone in the project"));
  }
  return step;
}

for (const mount of document.querySelectorAll("[data-project-step]")) {
  mount.replaceWith(projectStep(mount.dataset.projectStep));
}

const foundationSteps = document.querySelector("#project-foundations");
if (foundationSteps) {
  foundationSteps.append(...foundationLessonFiles.map((_, index) =>
    projectStep(String(index + 1).padStart(2, "0"), true)));
  document.querySelector("#project-structures").append(...structureLessonIds.map(key => projectStep(key, true)));
  const target = document.getElementById(location.hash.slice(1));
  if (target) target.scrollIntoView();
}
