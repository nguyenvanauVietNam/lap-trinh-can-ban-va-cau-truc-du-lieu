"use strict";

function renderLessonPractice(lessonId, practice, english) {
  function make(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function label(tag, vi, en, className) {
    return setCourseText(make(tag, className), vi, en);
  }

  const block = make("section", "lesson-workshop");
  block.id = lessonId + "-thuc-hanh";
  const heading = label("h3", "Thử ngay sau phần kiến thức", "Practice what you just learned");
  heading.id = block.id + "-title";
  block.setAttribute("aria-labelledby", heading.id);

  const { visual, quiz, task } = practice;
  const [visualTitle, visualLabels, unit] = english.visual;
  const figure = make("figure", "workshop-visual");
  figure.append(label("figcaption", visual.title, visualTitle));
  if (visual.rows) {
    const max = Math.max(...visual.rows.map(([, value]) => value), 1);
    const rows = make("ul", "workshop-chart");
    for (const [index, [rowLabel, value]] of visual.rows.entries()) {
      const row = make("li");
      const track = make("span", "workshop-track");
      track.setAttribute("aria-hidden", "true");
      const bar = make("span", "workshop-bar");
      bar.style.width = (value / max * 100) + "%";
      track.append(bar);
      row.append(label("span", rowLabel, visualLabels[index]), track, make("span", "workshop-value", value));
      rows.append(row);
    }
    figure.append(label("p", visual.unit, unit, "workshop-unit"), rows);
  } else {
    const steps = make("ol", "workshop-flow");
    if (visual.decision) {
      const [input, condition, yes, no] = visual.decision;
      const decision = make("li", "workshop-branch-point");
      const paths = make("ul", "workshop-branches");
      paths.append(label("li", yes, visualLabels[2]), label("li", no, visualLabels[3]));
      decision.append(label("div", condition, visualLabels[1], "workshop-step workshop-condition"), paths);
      steps.append(label("li", input, visualLabels[0], "workshop-step"), decision);
    } else {
      steps.append(...visual.flow.map((step, index) => label("li", step, visualLabels[index], "workshop-step")));
    }
    figure.append(steps);
  }

  const [question, options, correct, explanation] = quiz;
  const [englishQuestion, englishOptions, englishExplanation] = english.quiz;
  const form = make("form", "workshop-quiz");
  const choices = make("fieldset");
  choices.append(label("legend", question, englishQuestion));
  for (const [index, option] of options.entries()) {
    const choice = make("label", "workshop-choice");
    const radio = make("input");
    radio.type = "radio";
    radio.name = "answer";
    radio.value = String(index);
    radio.required = true;
    choice.append(radio, label("span", option, englishOptions[index]));
    choices.append(choice);
  }
  const verify = label("button", "Kiểm tra đáp án", "Check answer", "workshop-check");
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
    if (passed) setCourseText(result, "Đúng. " + explanation, "Correct. " + englishExplanation);
    else setCourseText(result, "Chưa đúng. Hãy xem lại hình hoặc theo dõi từng bước, rồi thử lại.",
      "Not yet. Review the figure or trace the steps and try again.");
    result.dataset.correct = String(passed);
  });

  const [taskTitle, prompt, hint, test] = task;
  const exercise = make("div", "workshop-task");
  const help = make("details");
  help.append(label("summary", "Mở gợi ý và ca kiểm thử", "Show hint and test case"), label("p", hint, english.task[2]));
  const testCase = make("p");
  testCase.append(label("strong", "Ca kiểm thử", "Test case"), make("br"), coursePair(test, english.task[3]));
  help.append(testCase);
  exercise.append(label("h4", taskTitle, english.task[0]), label("p", prompt, english.task[1]), help);
  block.append(heading, figure, form, exercise);
  return block;
}

for (const slot of document.querySelectorAll("[data-foundation-practice]")) {
  const key = slot.dataset.foundationPractice;
  slot.replaceWith(renderLessonPractice("bai-" + key, foundationPractice[key], practiceEnglish[key]));
}
