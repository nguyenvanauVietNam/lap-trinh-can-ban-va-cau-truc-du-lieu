# 03 - Operators & Conditions

## Objectives
- Dùng arithmetic, comparison và logical operators.
- Viết if/else và else-if.
- Biến business rule thành Boolean expression.
- Nhận diện boundary case.

## Mental model
Một condition trả về true hoặc false. Nhiều rule có thể nối bằng AND/OR.

Ví dụ ATM:
- amount > 0
- amount % 50000 == 0
- balance - amount >= 50000

Rút tiền hợp lệ khi cả ba điều kiện đều đúng.

## Practice
1. Even/Odd dùng `%`.
2. Positive/Negative/Zero.
3. Chia hết cho 3, cho 5, hoặc cả hai.
4. Adult Checker.
5. Grade Classification.
6. Largest of Three.
7. Ticket Price theo nhóm tuổi/quy tắc đề bài.
8. ATM Withdrawal Validator.

## Boundary drill
Với balance = 1,000,000 và minimum remaining = 50,000, kiểm thử:
- 0
- 50,000
- 525,000
- 950,000
- 1,000,000

Học viên phải ghi Expected trước khi Run.

## Debug challenge
Cố ý thay `>= 50000` thành `> 50000`. Tìm test case phân biệt hai phiên bản và giải thích lỗi.
