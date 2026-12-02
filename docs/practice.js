"use strict";

function renderLessonPractice(lessonId, practice) {
  function make(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  const block = make("section", "lesson-workshop");
  block.id = lessonId + "-thuc-hanh";
  const heading = make("h3", "", "Thử ngay sau phần kiến thức");
  heading.id = block.id + "-title";
  block.setAttribute("aria-labelledby", heading.id);

  const { visual, quiz, task } = practice;
  const figure = make("figure", "workshop-visual");
  figure.append(make("figcaption", "", visual.title));
  if (visual.rows) {
    const max = Math.max(...visual.rows.map(([, value]) => value), 1);
    const rows = make("ul", "workshop-chart");
    rows.setAttribute("aria-label", visual.unit);
    for (const [label, value] of visual.rows) {
      const row = make("li");
      const track = make("span", "workshop-track");
      track.setAttribute("aria-hidden", "true");
      const bar = make("span", "workshop-bar");
      bar.style.width = (value / max * 100) + "%";
      track.append(bar);
      row.append(make("span", "", label), track, make("span", "workshop-value", value));
      rows.append(row);
    }
    figure.append(make("p", "workshop-unit", visual.unit), rows);
  } else {
    const steps = make("ol", "workshop-flow");
    if (visual.decision) {
      const [input, condition, yes, no] = visual.decision;
      const decision = make("li", "workshop-branch-point");
      const paths = make("ul", "workshop-branches");
      paths.append(make("li", "", yes), make("li", "", no));
      decision.append(make("div", "workshop-step workshop-condition", condition), paths);
      steps.append(make("li", "workshop-step", input), decision);
    } else {
      steps.append(...visual.flow.map(step => make("li", "workshop-step", step)));
    }
    figure.append(steps);
  }

  const [question, options, correct, explanation] = quiz;
  const form = make("form", "workshop-quiz");
  const choices = make("fieldset");
  choices.append(make("legend", "", question));
  for (const [index, option] of options.entries()) {
    const label = make("label", "workshop-choice");
    const radio = make("input");
    radio.type = "radio";
    radio.name = "answer";
    radio.value = String(index);
    radio.required = true;
    label.append(radio, make("span", "", option));
    choices.append(label);
  }
  const verify = make("button", "workshop-check", "Kiểm tra đáp án");
  verify.type = "submit";
  const result = make("p", "workshop-feedback");
  result.setAttribute("role", "status");
  form.append(choices, verify, result);
  form.addEventListener("change", () => {
    result.textContent = "";
    result.removeAttribute("data-correct");
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    const passed = new FormData(form).get("answer") === String(correct);
    result.textContent = passed ? "Đúng. " + explanation : "Chưa đúng. Hãy xem lại hình hoặc theo dõi từng bước, rồi thử lại.";
    result.dataset.correct = String(passed);
  });

  const [taskTitle, prompt, hint, test] = task;
  const exercise = make("div", "workshop-task");
  const help = make("details");
  help.append(make("summary", "", "Mở gợi ý và ca kiểm thử"), make("p", "", hint));
  const testCase = make("p");
  testCase.append(make("strong", "", "Ca kiểm thử"), " · " + test);
  help.append(testCase);
  exercise.append(make("h4", "", taskTitle), make("p", "", prompt), help);
  block.append(heading, figure, form, exercise);
  return block;
}

for (const slot of document.querySelectorAll("[data-foundation-practice]")) {
  const key = slot.dataset.foundationPractice;
  slot.replaceWith(renderLessonPractice("bai-" + key, foundationPractice[key]));
}
