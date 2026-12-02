# 05 - Functions & Decomposition

## Objectives
- Hiểu parameter, argument và return value.
- Dùng void khi không cần trả giá trị.
- Tách chương trình thành các trách nhiệm nhỏ.
- Hiểu local scope.

## Decomposition rule
Một function nên có một trách nhiệm rõ ràng và tên mô tả được hành động.

## Practice
1. `sum(a,b)`.
2. `max(a,b)`.
3. `isEven(n)`.
4. `calculateBMI(weight,height)`.
5. `calculateGrade(score)`.
6. `isValidAmount(amount)`.
7. `canWithdraw(balance,amount)`.
8. `withdraw`, `deposit`, `showBalance`.

## Refactoring lab
Cho một chương trình ATM viết toàn bộ trong main. Học viên đánh dấu các nhóm trách nhiệm, sau đó tách thành function mà không thay đổi business logic.

## Common mistakes
- Quên return.
- Return sai type.
- Nhầm parameter và argument.
- Mong local variable tồn tại ngoài function.

## Challenge
Viết calculator trong đó mỗi operation là một function riêng.
