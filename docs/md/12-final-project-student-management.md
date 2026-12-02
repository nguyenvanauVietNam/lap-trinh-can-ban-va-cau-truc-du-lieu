# 12 - Final Project: Student Management Console

## Goal
Tổng hợp kiến thức khóa học thành một console application có menu và dữ liệu nhiều sinh viên.

## Data tối thiểu
- Student ID
- Name
- Score

## Menu
```text
1. Add Student
2. Show Students
3. Find Student
4. Update Student
5. Delete Student
6. Statistics
0. Exit
```

## Incremental milestones
### V1
Add / List / Find.

### V2
Validate empty ID, duplicate ID và score ngoài phạm vi được quy định.

### V3
Update / Delete, gồm trường hợp không tìm thấy ID.

### V4
Average score, highest score, pass/fail count.

## Required evidence
- Requirements/Rules.
- Pseudocode cấp cao.
- Function list.
- C++ hoặc Java final implementation; khuyến khích làm lại bằng ngôn ngữ còn lại.
- Test plan.
- README compile/run.
- Demo script.

## Acceptance tests gợi ý
- Add student hợp lệ.
- Duplicate ID bị từ chối.
- Find existing/non-existing ID.
- Update/Delete existing/non-existing ID.
- Statistics khi có dữ liệu.
- Empty-list behavior.

## Stretch goals
File persistence, sorting, OOP refactor được đánh dấu Next Course để tránh tăng scope bắt buộc.
