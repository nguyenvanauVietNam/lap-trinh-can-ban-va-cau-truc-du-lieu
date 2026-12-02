"use strict";

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined) node.textContent = content;
  return node;
}

function makeDiagram(diagram, english) {
  const figure = element("figure", "diagram");
  const body = element("div", "diagram-body");
  body.setAttribute("aria-hidden", "true");
  if (diagram.nodes) {
    body.classList.add("network");
    const canvas = element("canvas");
    canvas.width = 1080;
    canvas.height = 420;
    const context = canvas.getContext("2d");
    context.strokeStyle = "#527566";
    context.lineWidth = 5;
    context.beginPath();
    for (const [from, to] of diagram.edges) {
      const [, x1, y1] = diagram.nodes[from];
      const [, x2, y2] = diagram.nodes[to];
      context.moveTo(x1 * canvas.width / 100, y1 * canvas.height / 100);
      context.lineTo(x2 * canvas.width / 100, y2 * canvas.height / 100);
    }
    context.stroke();
    body.append(canvas);
    diagram.nodes.forEach(([label, x, y], index) => {
      const node = element("span", index === 0 ? "diagram-node emphasis" : "diagram-node", label);
      node.style.left = x + "%";
      node.style.top = y + "%";
      body.append(node);
    });
  } else {
    for (const [index, [label, ...values]] of diagram.rows.entries()) {
      const [englishLabel, ...englishValues] = english.rows[index];
      const row = element("div", "diagram-row");
      row.append(setCourseText(element("span", "diagram-label"), label, englishLabel));
      for (const [position, value] of values.entries()) {
        const highlighted = value.startsWith("*");
        const style = highlighted ? "diagram-node emphasis" : "diagram-node";
        row.append(setCourseText(element("span", value === "→" ? "diagram-link" : style),
          value.replace(/^\*/, ""), englishValues[position].replace(/^\*/, "")));
      }
      body.append(row);
    }
  }
  const caption = setCourseText(element("figcaption"), diagram.caption, english.caption);
  if (diagram.rows) {
    const describeRows = rows => " " + rows.map(([label, ...values]) =>
      label + " " + values.map(value => value.replace(/^\*/, "")).join(" ") + ".").join(" ");
    caption.append(setCourseText(element("span", "sr-only"), describeRows(diagram.rows), describeRows(english.rows)));
  }
  figure.append(body, caption);
  return figure;
}

function makeCodeBox(key, title, englishTitle) {
  const box = element("div", "code-box");
  const top = element("div", "code-top");
  const tablist = element("div", "code-tabs");
  tablist.setAttribute("role", "tablist");
  function labelTabs() {
    tablist.setAttribute("aria-label", courseLanguage === "en" ? "Programming languages for " + englishTitle :
      courseLanguage === "both" ? "Ngôn ngữ lập trình / Programming languages" : "Ngôn ngữ cho ví dụ " + title);
  }
  labelTabs();
  document.addEventListener("course-language-change", labelTabs);
  const status = element("p", "copy-status");
  status.setAttribute("role", "status");
  const code = element("code");
  const pre = element("pre");
  pre.append(code);
  const panel = element("div", "code-panel");
  panel.id = key + "-panel";
  panel.tabIndex = 0;
  panel.setAttribute("role", "tabpanel");
  panel.append(pre);
  const tabs = languages.map((language, index) => {
    const tab = element("button", "", language);
    tab.type = "button";
    tab.id = key + "-tab-" + index;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", panel.id);
    tab.addEventListener("click", () => select(index));
    return tab;
  });
  let selected = 0;

  function select(index) {
    selected = index;
    tabs.forEach((tab, position) => {
      tab.setAttribute("aria-selected", String(position === index));
      tab.tabIndex = position === index ? 0 : -1;
    });
    panel.setAttribute("aria-labelledby", tabs[index].id);
    code.textContent = examples[key][index];
    pre.scrollTop = 0;
    pre.scrollLeft = 0;
    status.textContent = "";
  }

  tablist.addEventListener("keydown", event => {
    const first = 0;
    const last = tabs.length - 1;
    let next;
    switch (event.key) {
      case "Home": next = first; break;
      case "End": next = last; break;
      case "ArrowLeft": next = selected === first ? last : selected - 1; break;
      case "ArrowRight": next = selected === last ? first : selected + 1; break;
      default: return;
    }
    event.preventDefault();
    select(next);
    tabs[next].focus();
  });

  const copy = setCourseText(element("button", "copy"), "Sao chép mã", "Copy code");
  copy.type = "button";
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      setCourseText(status, "Đã sao chép mã.", "Code copied.");
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      setCourseText(status, "Đã chọn mã. Nhấn Ctrl+C hoặc ⌘C để sao chép.",
        "Code selected. Press Ctrl+C or ⌘C to copy.");
    }
  });
  tablist.append(...tabs);
  top.append(tablist, copy);
  box.append(top, panel, status);
  select(0);
  return box;
}

function makeExample(example, english) {
  const [title, description, input] = english;
  const section = element("section", "example");
  const sample = element("dl", "sample");
  const output = element("dd");
  for (const [index, line] of example.output.split("\n").entries()) {
    if (index > 0) output.append(element("br"));
    output.append(element("code", "", line));
  }
  sample.append(setCourseText(element("dt"), "Dữ liệu mẫu", "Sample input"),
    setCourseText(element("dd"), example.input, input),
    setCourseText(element("dt"), "Kết quả", "Output"), output);
  section.append(setCourseText(element("h3"), example.title, title),
    setCourseText(element("p"), example.description, description), sample, makeCodeBox(example.key, example.title, title));
  return section;
}

function makeExercises(exercises, english) {
  const section = element("section", "exercise-list");
  section.append(setCourseText(element("h3"), "Bài tập nâng cao", "Advanced exercises"));
  for (const [index, exercise] of exercises.entries()) {
    const [title, task, hintText, check] = english[index];
    const item = element("article", "exercise");
    const hint = element("details");
    hint.append(setCourseText(element("summary"), "Mở gợi ý và ca kiểm thử", "Show hint and test case"),
      setCourseText(element("p"), exercise.hint, hintText),
      setCourseText(element("p"), "Kiểm thử · " + exercise.check, "Test case · " + check));
    item.append(setCourseText(element("h4"), exercise.title, title), setCourseText(element("p"), exercise.task, task), hint);
    section.append(item);
  }
  return section;
}

const lessonList = document.querySelector("#lesson-list");
for (const [index, lesson] of lessons.entries()) {
  const english = structureEnglish[lesson.id];
  const article = element("article", "lesson");
  article.id = lesson.id;
  const title = setCourseText(element("h2", "lesson-title"), lesson.title, english.title);
  title.id = lesson.id + "-title";
  article.setAttribute("aria-labelledby", title.id);
  const concepts = element("ul", "concepts");
  concepts.append(...lesson.concepts.map((point, position) => setCourseText(element("li"), point, english.concepts[position])));
  const [firstExample, ...remainingExamples] = lesson.examples.map((example, position) => makeExample(example, english.examples[position]));
  article.append(setCourseText(element("p", "eyebrow"), "Mô-đun " + (index + 1), "Module " + (index + 1)), title,
    setCourseText(element("p", "lesson-intro"), lesson.intro, english.intro), concepts, makeDiagram(lesson.diagram, english.diagram),
    firstExample, renderLessonPractice(lesson.id, structurePractice[lesson.id], practiceEnglish[lesson.id]),
    projectStep(lesson.id), ...remainingExamples, makeExercises(lesson.exercises, english.exercises));
  lessonList.append(article);
}

// A bookmark can target a lesson inserted after the document was parsed.
if (location.hash) {
  const target = document.getElementById(location.hash.slice(1));
  if (target?.matches(".lesson, .lesson-workshop, .project-step")) target.scrollIntoView();
}

const labBlocks = document.querySelector("#lab-blocks");
const labRule = document.querySelector("#lab-rule");
const labStatus = document.querySelector("#lab-status");
const addButton = document.querySelector("#lab-add");
const removeButton = document.querySelector("#lab-remove");
const modes = [...document.querySelectorAll("[data-mode]")];
const startingValues = [12, 7, 25];
const incomingValues = [18, 9, 31, 6, 42, 14];
const capacity = 6;
let mode = "stack";
let values = [...startingValues];
let nextValue = 0;
let labMessage = ["Ô viền đậm là phần tử kế tiếp.", "The highlighted cell is next."];

function updateLab(message = labMessage) {
  labMessage = message;
  const isStack = mode === "stack";
  const nextIndex = isStack ? values.length - 1 : 0;
  setCourseText(labRule, isStack ? "LIFO · Vào sau, ra trước" : "FIFO · Vào trước, ra trước",
    isStack ? "LIFO · Last in, first out" : "FIFO · First in, first out");
  labBlocks.replaceChildren(...values.map((value, index) => {
    const current = index === nextIndex;
    const block = element("span", current ? "data-block current" : "data-block", value);
    block.setAttribute("role", "listitem");
    if (current) block.setAttribute("aria-label", value + (courseLanguage === "en" ? ", next out" : ", lấy ra kế tiếp"));
    return block;
  }));
  for (const control of modes) control.setAttribute("aria-pressed", String(control.dataset.mode === mode));
  addButton.disabled = values.length === capacity;
  removeButton.disabled = values.length === 0;
  const state = values.length === 0 ? " Cấu trúc đang rỗng."
    : " Phần tử lấy ra kế tiếp là " + values[nextIndex] + ".";
  const englishState = values.length === 0 ? " The structure is empty." : " The next item is " + values[nextIndex] + ".";
  setCourseText(labStatus, message[0] + state, message[1] + englishState);
}

function resetLab(message) {
  values = [...startingValues];
  nextValue = 0;
  updateLab(message);
}

for (const control of modes) {
  control.addEventListener("click", () => {
    if (control.dataset.mode === mode) return;
    mode = control.dataset.mode;
    resetLab(mode === "stack" ? ["Đã chuyển sang Stack.", "Switched to Stack."] : ["Đã chuyển sang Queue.", "Switched to Queue."]);
  });
}
addButton.addEventListener("click", () => {
  const value = incomingValues[nextValue++ % incomingValues.length];
  values.push(value);
  updateLab(["Đã thêm " + value + ".", "Added " + value + "."]);
});
removeButton.addEventListener("click", () => {
  const value = mode === "stack" ? values.pop() : values.shift();
  updateLab(["Đã lấy " + value + ".", "Removed " + value + "."]);
});
document.querySelector("#lab-reset").addEventListener("click", () => resetLab(["Đã đặt lại.", "Reset."]));
document.addEventListener("course-language-change", () => updateLab());
updateLab();
