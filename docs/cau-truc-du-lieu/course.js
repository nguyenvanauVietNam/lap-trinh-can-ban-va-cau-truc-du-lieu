"use strict";

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined) node.textContent = content;
  return node;
}

function makeDiagram(diagram) {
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
    for (const [label, ...values] of diagram.rows) {
      const row = element("div", "diagram-row");
      row.append(element("span", "diagram-label", label));
      for (const value of values) {
        const highlighted = value.startsWith("*");
        const style = highlighted ? "diagram-node emphasis" : "diagram-node";
        row.append(element("span", value === "→" ? "diagram-link" : style, highlighted ? value.slice(1) : value));
      }
      body.append(row);
    }
  }
  const caption = element("figcaption", "", diagram.caption);
  if (diagram.rows) {
    caption.append(element("span", "sr-only", " " + diagram.rows.map(([label, ...values]) =>
      label + " " + values.map(value => value.replace(/^\*/, "")).join(" ") + ".").join(" ")));
  }
  figure.append(body, caption);
  return figure;
}

function makeCodeBox(key, title) {
  const box = element("div", "code-box");
  const top = element("div", "code-top");
  const tablist = element("div", "code-tabs");
  tablist.setAttribute("role", "tablist");
  tablist.setAttribute("aria-label", "Ngôn ngữ cho ví dụ " + title);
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

  const copy = element("button", "copy", "Sao chép mã");
  copy.type = "button";
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      status.textContent = "Đã sao chép mã.";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = "Đã chọn mã. Nhấn Ctrl+C hoặc ⌘C để sao chép.";
    }
  });
  tablist.append(...tabs);
  top.append(tablist, copy);
  box.append(top, panel, status);
  select(0);
  return box;
}

function makeExample(example) {
  const section = element("section", "example");
  const sample = element("dl", "sample");
  const output = element("dd");
  for (const [index, line] of example.output.split("\n").entries()) {
    if (index > 0) output.append(element("br"));
    output.append(element("code", "", line));
  }
  sample.append(element("dt", "", "Dữ liệu mẫu"), element("dd", "", example.input),
    element("dt", "", "Kết quả"), output);
  section.append(element("h3", "", example.title), element("p", "", example.description),
    sample, makeCodeBox(example.key, example.title));
  return section;
}

function makeExercises(exercises) {
  const section = element("section", "exercise-list");
  section.append(element("h3", "", "Bài tập nâng cao"));
  for (const exercise of exercises) {
    const item = element("article", "exercise");
    const hint = element("details");
    hint.append(element("summary", "", "Mở gợi ý và ca kiểm thử"), element("p", "", exercise.hint),
      element("p", "", "Kiểm thử: " + exercise.check));
    item.append(element("h4", "", exercise.title), element("p", "", exercise.task), hint);
    section.append(item);
  }
  return section;
}

const lessonList = document.querySelector("#lesson-list");
for (const [index, lesson] of lessons.entries()) {
  const article = element("article", "lesson");
  article.id = lesson.id;
  const title = element("h2", "lesson-title", lesson.title);
  title.id = lesson.id + "-title";
  article.setAttribute("aria-labelledby", title.id);
  const concepts = element("ul", "concepts");
  concepts.append(...lesson.concepts.map(point => element("li", "", point)));
  const [firstExample, ...remainingExamples] = lesson.examples;
  article.append(element("p", "eyebrow", "Mô-đun " + (index + 1)), title,
    element("p", "lesson-intro", lesson.intro), concepts, makeDiagram(lesson.diagram),
    makeExample(firstExample), renderLessonPractice(lesson.id, structurePractice[lesson.id]),
    ...remainingExamples.map(makeExample), makeExercises(lesson.exercises));
  lessonList.append(article);
}

// A bookmark can target a lesson inserted after the document was parsed.
if (location.hash) {
  const target = document.getElementById(location.hash.slice(1));
  if (target?.matches(".lesson, .lesson-workshop")) target.scrollIntoView();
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

function updateLab(message) {
  const isStack = mode === "stack";
  const nextIndex = isStack ? values.length - 1 : 0;
  labRule.textContent = isStack ? "LIFO · Vào sau, ra trước" : "FIFO · Vào trước, ra trước";
  labBlocks.replaceChildren(...values.map((value, index) => {
    const current = index === nextIndex;
    const block = element("span", current ? "data-block current" : "data-block", value);
    block.setAttribute("role", "listitem");
    if (current) block.setAttribute("aria-label", value + ", lấy ra kế tiếp");
    return block;
  }));
  for (const control of modes) control.setAttribute("aria-pressed", String(control.dataset.mode === mode));
  addButton.disabled = values.length === capacity;
  removeButton.disabled = values.length === 0;
  const state = values.length === 0 ? " Cấu trúc đang rỗng."
    : " Phần tử lấy ra kế tiếp là " + values[nextIndex] + ".";
  labStatus.textContent = message + state;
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
    resetLab(mode === "stack" ? "Đã chuyển sang Stack." : "Đã chuyển sang Queue.");
  });
}
addButton.addEventListener("click", () => {
  const value = incomingValues[nextValue++ % incomingValues.length];
  values.push(value);
  updateLab("Đã thêm " + value + ".");
});
removeButton.addEventListener("click", () => {
  const value = mode === "stack" ? values.pop() : values.shift();
  updateLab("Đã lấy " + value + ".");
});
document.querySelector("#lab-reset").addEventListener("click", () => resetLab("Đã đặt lại."));
updateLab("Ô viền đậm là phần tử kế tiếp.");
