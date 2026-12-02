# 10 - ATM Case Study

## Mục tiêu
Dùng một bài toán duy nhất để kết nối variables, operators, conditions, loops, functions, testing và debugging.

## Simplified rules
- `amount > 0`
- `amount % 50000 == 0`
- Sau giao dịch `balance >= 50000`

Đây là mô phỏng học tập, không phải đặc tả nghiệp vụ ATM thực tế.

## Stage 1 - Expression
Chỉ viết và đánh giá từng Boolean expression.

## Stage 2 - Condition
Nếu tất cả rules đúng thì tính new balance, ngược lại in lý do không hợp lệ.

## Stage 3 - Testing
Với balance 1,000,000, test 0; 50,000; 525,000; 950,000; 1,000,000.

## Stage 4 - Functions
Tách `isValidAmount`, `canWithdraw`, `withdraw`, `deposit`, `showBalance`.

## Stage 5 - Loop/Menu
```text
1. Check Balance
2. Withdraw
3. Deposit
0. Exit
```

## Stage 6 - Defect injection
Chủ động tạo các lỗi:
- `<` thay vì `<=` hoặc ngược lại theo rule.
- Bỏ modulo validation.
- Trừ balance trước khi validate.
- Menu không exit.

Học viên phải tạo test chứng minh lỗi trước khi sửa.

## Completion evidence
- Pseudocode.
- Flowchart.
- C++ implementation.
- Java implementation.
- Test table.
- Giải thích một boundary defect.
