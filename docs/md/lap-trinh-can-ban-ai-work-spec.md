# AI WORK SPEC - KHÓA HỌC LẬP TRÌNH CĂN BẢN

## 1. Mục tiêu
Thiết kế khóa học tự học Lập trình căn bản sử dụng C++ và Java. Khóa học không tập trung học thuộc cú pháp mà giúp người mới hình thành tư duy giải quyết vấn đề, hiểu chương trình hoạt động ra sao, tự viết chương trình console, tự kiểm thử, debug và sử dụng AI đúng cách.

Sau khóa học, học viên cần có thể:
- Hiểu Problem -> Input/Output -> Rules -> Algorithm -> Code -> Test.
- Tự cài môi trường, tạo file/project, compile, run và đọc lỗi cơ bản.
- Sử dụng biến, kiểu dữ liệu, toán tử, điều kiện, vòng lặp, hàm, array và string.
- Viết pseudocode và flowchart trước khi code khi bài toán cần phân tích.
- Trace chương trình bằng tay và dự đoán output.
- Tạo test case gồm normal, invalid và boundary cases.
- Phân biệt syntax/compile/runtime/logic error ở mức cơ bản.
- Chuyển cùng một thuật toán sang C++ và Java.
- Hoàn thành một mini project console và giải thích được code của mình.
- Sử dụng AI như tutor, không copy đáp án một cách thụ động.

## 2. Triết lý thiết kế khóa học
Mỗi chủ đề phải đi theo chu trình:
Problem -> Input/Output -> Rules -> Example -> Pseudocode -> Flowchart -> C++ -> Java -> Compile/Run -> Test -> Debug -> Explain -> Challenge.

Quy tắc:
1. Logic trước cú pháp.
2. Mỗi khái niệm phải có ví dụ đời thường và code nhỏ.
3. C++ và Java thể hiện cùng logic, tránh biến khóa học thành hai khóa ngôn ngữ riêng.
4. Học viên phải dự đoán kết quả trước khi Run.
5. Không đưa Solution ngay. Luôn có Hint trước Solution.
6. Mỗi chương phải có bài tập từ dễ đến khó.
7. Mỗi chương kết thúc bằng Self-check/Quiz và một bài Challenge.
8. Case ATM được dùng xuyên suốt để kết nối biến, toán tử, if, loop, function, test và debug.
9. Project quản lý sinh viên là bài tổng hợp cuối khóa.

## 3. Chỉ mục khóa học

### Module 00 - Course Introduction
- Lập trình là gì?
- Lập trình giải quyết vấn đề như thế nào?
- Tổng quan C++ và Java.
- Cách học khóa học.
- Cách tự đánh giá tiến bộ.

### Module 01 - Computer & Programming Fundamentals
- Source code, compiler, runtime, executable.
- CPU, RAM, Storage ở mức nhập môn.
- Một chương trình bắt đầu và kết thúc thế nào.
- Statement và execution flow.
- Input -> Process -> Output.

### Module 02 - Development Environment
- Cài compiler/JDK và IDE/editor.
- Tạo chương trình C++ đầu tiên.
- Tạo chương trình Java đầu tiên.
- Compile, Run, Build.
- Terminal/console căn bản.
- Đọc compiler message.

### Module 03 - First Program & Basic I/O
- Hello World.
- Cấu trúc chương trình.
- Console output.
- Console input.
- Comment và code formatting.

### Module 04 - Variables & Data Types
- Variable, declaration, assignment, initialization.
- int, integer lớn, double, boolean, char, string.
- constant.
- Scope cơ bản.
- Type conversion cơ bản.

### Module 05 - Operators & Expressions
- +, -, *, /, %.
- ==, !=, >, <, >=, <=.
- &&, ||, !.
- Assignment operators.
- Operator precedence.
- Boolean expressions.

### Module 06 - Conditions
- if.
- if/else.
- else-if.
- Nested condition.
- Multiple conditions.
- Boundary condition.
- Decision flowchart.

### Module 07 - Loops
- for, while, do-while.
- Counter và accumulator.
- break, continue.
- Nested loop.
- Infinite loop và cách nhận biết.

### Module 08 - Functions
- Function là gì.
- Parameter, argument, return value.
- void.
- Local variable và scope.
- Tách bài toán thành function nhỏ.
- Refactoring code dài.

### Module 09 - Arrays & Strings
- Array, index, traversal.
- Search trong array.
- Min, max, sum, average.
- String input/output và thao tác cơ bản.
- Array + loop + function.

### Module 10 - Debugging
- Syntax/compile error.
- Runtime error.
- Logic error.
- Đọc error message.
- Trace giá trị biến.
- Debug theo giả thuyết.
- Sửa một lỗi tại một thời điểm.

### Module 11 - Testing Fundamentals
- Expected vs Actual.
- Test case.
- Positive/normal case.
- Invalid case.
- Boundary case.
- Regression ở mức khái niệm.
- Thiết kế test trước khi sửa lỗi.

### Module 12 - Problem Solving
- Làm rõ yêu cầu.
- Xác định Input/Output.
- Xác định Rules/Constraints.
- Chia nhỏ bài toán.
- Ví dụ bằng tay.
- Edge cases.

### Module 13 - Pseudocode & Flowchart
- Viết pseudocode.
- Flowchart: Start/End, Process, Decision, Input/Output.
- Chuyển flowchart thành code.
- Phân biệt flowchart và data-flow ở mức giới thiệu.

### Module 14 - C++ vs Java
- Cùng một thuật toán, hai cách biểu diễn.
- main, input/output, variable, condition, loop, function, array.
- Điểm giống về logic.
- Khác biệt cú pháp cơ bản.
- Không đi sâu framework/OOP nâng cao ở khóa này.

### Module 15 - ATM Case Study
- Phân tích yêu cầu.
- Quy tắc rút tiền.
- Pseudocode.
- Flowchart.
- Implementation.
- Refactor bằng function.
- Loop/menu.
- Test normal/invalid/boundary.
- Debug lỗi < và <=.

### Module 16 - Mini Exercises
- Bộ bài tập tổng hợp tăng dần độ khó.
- Mỗi bài có Hint, Test và Solution giải thích.

### Module 17 - Final Project: Student Management Console
- Requirements.
- Data model đơn giản.
- Add/List/Find/Update/Delete.
- Validate input.
- Statistics.
- Test plan.
- Demo và README/hướng dẫn chạy.

### Module 18 - Learning Programming with AI
- AI như tutor.
- Prompt hỏi gợi mở.
- Prompt giải thích code.
- Prompt debug.
- Prompt sinh test case.
- Cách kiểm chứng output AI.
- Không gửi dữ liệu nhạy cảm.

### Module 19 - What's Next?
- OOP.
- Data Structures & Algorithms.
- Database/SQL.
- Git/GitHub.
- Operating System/Linux basics.
- Web/API hoặc hướng phát triển tiếp theo.

## 4. Hệ thống bài thực hành

### Level 0 - Tooling
01. Hello World C++.
02. Hello World Java.
03. Sửa chương trình thiếu dấu/ký tự cú pháp.
04. Compile, Run và ghi lại output.
05. Đọc một compiler error và tìm dòng lỗi.

### Level 1 - Input/Output & Variables
06. Personal Information.
07. Age Calculator.
08. Rectangle Area & Perimeter.
09. Celsius -> Fahrenheit.
10. BMI Calculator.
11. Coffee Bill.
12. Simple Calculator.

### Level 2 - Operators
13. Even/Odd.
14. Positive/Negative/Zero.
15. Divisible by 3/5.
16. Swap two values.
17. Seconds -> hours/minutes/seconds.
18. ATM rule expressions.

### Level 3 - Conditions
19. Adult Checker.
20. Grade Classification.
21. Largest of 2 numbers.
22. Largest of 3 numbers.
23. Ticket Price.
24. Leap Year basic exercise.
25. ATM Withdrawal Validation.

### Level 4 - Loops
26. Print 1 -> N.
27. Sum 1 -> N.
28. Multiplication Table.
29. Count Even/Odd.
30. Factorial.
31. Digit Sum.
32. Password Retry, maximum 3 attempts.
33. Number Guessing mini-game.
34. ATM menu loop.

### Level 5 - Functions
35. sum(a,b).
36. max(a,b).
37. isEven(n).
38. calculateBMI().
39. calculateGrade().
40. ATM: isValidAmount().
41. ATM: canWithdraw().
42. ATM: withdraw()/deposit()/showBalance().

### Level 6 - Arrays & Strings
43. Enter N scores.
44. Sum/Average scores.
45. Min/Max.
46. Count pass/fail.
47. Linear search.
48. Reverse array.
49. Count characters in string.
50. Search student name/ID.

### Level 7 - Debugging Labs
51. Missing syntax.
52. Wrong assignment/comparison.
53. Division issue.
54. Wrong loop condition/infinite loop.
55. Array index bug.
56. Wrong boundary condition.
57. ATM <= vs < defect.
58. Function returning wrong value.

### Level 8 - Problem Solving Challenges
59. Coffee shop discount.
60. Electricity bill simplified.
61. Parking fee calculator.
62. Student score statistics.
63. Menu ordering console.
64. ATM complete console.

### Level 9 - Final Project
65. Student Management Console Version 1: Add/List/Find.
66. Version 2: duplicate ID + empty input validation.
67. Version 3: Update/Delete.
68. Version 4: score/average/pass-fail statistics.
69. Final test plan.
70. Final demo and explanation.

## 5. Template bắt buộc cho mỗi bài học
Mỗi lesson AI tạo phải có:
1. Lesson title.
2. Learning objectives, 3-5 mục đo được.
3. Prerequisites.
4. Concept explanation bằng ngôn ngữ đơn giản.
5. Real-life analogy.
6. Syntax/Concept map.
7. Worked example.
8. Code C++.
9. Code Java.
10. Line-by-line explanation khi cần.
11. Predict Before Run.
12. Common mistakes.
13. Quick quiz 3-5 câu.
14. Practice exercises.
15. Challenge.
16. Summary.
17. Self-check checklist.

## 6. Template bắt buộc cho mỗi bài thực hành
- ID / Title.
- Difficulty: Easy / Medium / Challenge.
- Estimated time.
- Concepts practiced.
- Problem statement.
- Input.
- Expected Output.
- Rules/Constraints.
- Sample input/output.
- Học viên tự viết Input -> Process -> Output.
- Học viên tự viết pseudocode.
- Flowchart nếu phù hợp.
- Predict Before Run.
- Test cases: normal + invalid + boundary.
- Hint 1: định hướng.
- Hint 2: gần lời giải hơn.
- C++ starter code nếu cần.
- Java starter code nếu cần.
- C++ solution.
- Java solution.
- Explanation.
- Common mistakes.
- Extension/Challenge.
- Self-check: "Tôi có thể giải thích bài này mà không nhìn đáp án?"

## 7. Case study xuyên suốt - ATM
Giả định bài tập:
- Balance ban đầu tùy test.
- Withdraw > 0.
- Withdraw chia hết cho 50,000.
- Sau khi rút phải còn ít nhất 50,000.

Chuỗi phát triển:
1. Viết biểu thức logic.
2. if/else validation.
3. Trace bằng tay.
4. Test 0, 50,000, 525,000, 950,000, 1,000,000 khi balance = 1,000,000.
5. Refactor thành function.
6. Thêm deposit/show balance.
7. Thêm menu loop.
8. Cố ý tạo defect `<` / `<=` và yêu cầu học viên tìm test chứng minh lỗi.

Đây chỉ là mô phỏng học tập, không đại diện đầy đủ nghiệp vụ ATM/ngân hàng thực tế.

## 8. Final Project - Student Management Console
Menu gợi ý:
1. Add Student
2. Show Students
3. Find Student
4. Update Student
5. Delete Student
6. Statistics
0. Exit

Yêu cầu tối thiểu:
- Student ID, name, score.
- Không chấp nhận ID rỗng.
- Không chấp nhận ID trùng.
- Add/List/Find/Update/Delete.
- Average, highest score, pass/fail count.
- Xử lý danh sách rỗng.
- Test normal, invalid, boundary.
- Có hướng dẫn compile/run.
- Học viên giải thích được function chính.

Không cần database trong phiên bản căn bản. Có thể dùng array/vector tương ứng phạm vi khóa học. Database, OOP nâng cao và file persistence là extension.

## 9. Quy tắc AI khi tạo nội dung khóa học
AI phải:
- Dùng tiếng Việt đơn giản; giữ keyword lập trình tiếng Anh trong ngoặc khi hữu ích.
- Dạy concept trước syntax.
- Không đưa đáp án ngay ở bài practice.
- Với exercise, trình bày Problem -> Hint 1 -> Hint 2 -> Solution.
- Khi đưa code, ưu tiên code nhỏ, chạy độc lập, dễ copy.
- Code C++ và Java phải thực hiện cùng yêu cầu và cho output tương đương.
- Không dùng framework khi chưa cần.
- Không đưa OOP nâng cao vào trước khi học viên nắm procedural fundamentals.
- Mọi code solution phải tự kiểm tra logic với sample/test cases.
- Không tuyên bố đã chạy code nếu chưa thực thi thật.
- Luôn giải thích lý do của boundary cases.
- Nếu AI sửa code, phải chỉ rõ lỗi, nguyên nhân, cách sửa và test xác nhận.
- Khuyến khích học viên giải thích lại bằng lời của mình.

## 10. Quy tắc tạo bài tập bằng AI
Khi được yêu cầu tạo bài tập cho một module:
1. Tạo 3 bài Easy.
2. Tạo 2 bài Medium.
3. Tạo 1 Challenge.
4. Không để bài sau phụ thuộc dữ liệu của bài trước trừ khi nói rõ.
5. Mỗi bài phải có expected behavior và ít nhất 3 test cases.
6. Ít nhất một test phải là boundary case nếu bài có điều kiện.
7. Không hiển thị Solution trước phần Hint.
8. Solution phải có cả C++ và Java nếu người dùng không yêu cầu chỉ một ngôn ngữ.

## 11. Đánh giá tiến độ học viên
Không đánh giá bằng số video đã xem. Đánh giá theo khả năng thực hiện.

Checkpoint A - Basic I/O:
- Tự tạo, compile và run chương trình.
- Tự nhập/xuất dữ liệu.

Checkpoint B - Logic:
- Tự viết điều kiện và loop.
- Trace được giá trị biến.

Checkpoint C - Decomposition:
- Tách bài toán thành function.
- Viết pseudocode trước code.

Checkpoint D - Data:
- Xử lý array/string cơ bản.
- Search/min/max/average.

Checkpoint E - Quality:
- Tạo test normal/invalid/boundary.
- Tìm và giải thích logic error.

Checkpoint F - Final:
- Hoàn thành mini project.
- Compile/run thành công.
- Demo một flow hoàn chỉnh.
- Giải thích code mà không phụ thuộc vào AI.

## 12. Definition of Done cho mỗi module
Một module chỉ hoàn thành khi có:
- Lesson content.
- C++ example.
- Java example.
- Demo walkthrough.
- Ít nhất 6 exercises theo Easy/Medium/Challenge.
- Quiz.
- Common mistakes.
- Testing checklist.
- Self-check.
- Summary.

## 13. Prompt điều khiển AI mẫu
Bạn là Instructional Designer và Senior Programming Mentor. Hãy xây dựng nội dung cho khóa "Lập trình căn bản" dành cho người chưa có nền tảng, dùng C++ và Java.

Mục tiêu quan trọng nhất là học viên hiểu tư duy lập trình và tự làm được, không học thuộc code.

Hãy tuân thủ tài liệu đặc tả này. Với mỗi lesson, giải thích concept bằng tiếng Việt dễ hiểu, dùng ví dụ thực tế, sau đó pseudocode/flowchart nếu phù hợp, rồi C++ và Java. Mỗi ví dụ code phải nhỏ và có thể chạy độc lập.

Với mỗi practice, KHÔNG đưa đáp án ngay. Thứ tự bắt buộc:
Problem -> Input/Output -> Rules -> Predict -> Pseudocode -> Test cases -> Hint 1 -> Hint 2 -> Solution C++ -> Solution Java -> Explanation -> Challenge -> Self-check.

Yêu cầu học viên luôn trả lời ba câu:
1. Input là gì?
2. Output mong đợi là gì?
3. Rule/condition nào biến Input thành Output?

Nếu phát hiện nội dung quá nâng cao so với lập trình căn bản, hãy đánh dấu "Next Course" thay vì nhét vào bài hiện tại.

## 14. Định hướng mở rộng sau khóa căn bản
- Object-Oriented Programming.
- Data Structures & Algorithms.
- Database + SQL + ERD.
- Git/GitHub.
- Linux/command line.
- Web fundamentals, HTTP, REST API.
- Unit testing theo hệ sinh thái ngôn ngữ.
- Software Engineering fundamentals.

Mục tiêu cuối: học viên không chỉ nói "tôi biết C++/Java", mà có thể nhận một bài toán nhỏ, phân tích, hiện thực, chạy, kiểm thử, tìm lỗi và giải thích được lời giải.
