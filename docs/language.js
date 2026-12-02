"use strict";

const courseLanguages = new Set(["vi", "en", "both"]);
const defaultCourseUrl = new URL(location.href);
let courseLanguage = defaultCourseUrl.searchParams.get("lang");
try {
  courseLanguage ??= localStorage.getItem("learning-site-language");
} catch { /* The URL still carries the selection. */ }
if (!courseLanguages.has(courseLanguage)) courseLanguage = "vi";

function courseNode(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function markCourseCopy(node, language) {
  node.dataset.courseCopy = language;
  node.lang = language;
  return node;
}

function coursePair(vi, en) {
  const fragment = document.createDocumentFragment();
  fragment.append(markCourseCopy(courseNode("span", vi), "vi"),
    markCourseCopy(courseNode("span", en), "en"));
  return fragment;
}

function setCourseText(node, vi, en) {
  node.replaceChildren(...(vi === en ? [vi] : [coursePair(vi, en)]));
  return node;
}

function translateCourseText(root, translations) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const changes = [];
  while (walker.nextNode()) {
    const text = walker.currentNode;
    const key = text.textContent.trim().replace(/\s+/g, " ");
    const translation = translations.get(key);
    if (translation && !text.parentElement.closest("[data-course-copy], style, script, code, pre")) {
      changes.push([text, translation]);
    }
  }
  for (const [text, translation] of changes) {
    const [, prefix, content, suffix] = text.textContent.match(/^(\s*)([\s\S]*?)(\s*)$/);
    text.replaceWith(prefix, coursePair(content, translation), suffix);
  }
}

function courseLink(href) {
  const url = new URL(href, location.href);
  url.searchParams.set("lang", courseLanguage);
  return url.href;
}

function setCourseLanguage(language, updateUrl = false) {
  courseLanguage = language;
  document.documentElement.dataset.courseLanguage = language;
  document.documentElement.lang = language === "en" ? "en" : "vi";
  for (const button of document.querySelectorAll("[data-course-select]")) {
    button.setAttribute("aria-pressed", String(button.dataset.courseSelect === language));
  }
  if (updateUrl) {
    const url = new URL(location.href);
    url.searchParams.set("lang", language);
    try { history.replaceState(null, "", url); } catch { /* Local files may restrict URL edits. */ }
    try { localStorage.setItem("learning-site-language", language); } catch { /* URL is sufficient. */ }
  }
  document.dispatchEvent(new Event("course-language-change"));
}

for (const mount of document.querySelectorAll("[data-language-switch]")) {
  mount.classList.add("language-switch", "no-print");
  mount.setAttribute("role", "group");
  mount.setAttribute("aria-label", "Ngôn ngữ học / Learning language");
  for (const [key, label] of [["vi", "Tiếng Việt"], ["en", "English"], ["both", "Cả hai / Both"]]) {
    const button = courseNode("button", label);
    button.type = "button";
    button.dataset.courseSelect = key;
    button.addEventListener("click", () => setCourseLanguage(key, true));
    mount.append(button);
  }
}

// Include the mode in local page navigation so links also work when opened from disk.
function carryCourseLanguage(link) {
  if (!link?.hasAttribute("href") || link.hasAttribute("download")) return;
  const href = link.getAttribute("href");
  if (href.startsWith("#")) return;
  const url = new URL(href, location.href);
  if (url.protocol !== location.protocol || url.host !== location.host || !url.pathname.endsWith(".html")) return;
  link.href = courseLink(href);
}

function updateCourseLinks(root = document) {
  for (const link of root.querySelectorAll("a[href]")) carryCourseLanguage(link);
}
document.addEventListener("course-language-change", () => updateCourseLinks());
document.addEventListener("DOMContentLoaded", () => updateCourseLinks());
setCourseLanguage(courseLanguage);
