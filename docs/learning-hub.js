"use strict";

// Preserve links shared before the Cấu trúc dữ liệu course moved into its own folder.
const previousCourseAnchors = [
  "#lo-trinh", "#chuyen-de", "#big-o", "#array-list", "#stack-queue",
  "#hash", "#tree", "#heap-graph", "#sort-search", "#du-an"
];

if (previousCourseAnchors.includes(location.hash)) {
  location.replace(courseLink("docs/cau-truc-du-lieu/index.html" + location.hash));
}
