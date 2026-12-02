# 08 - Debugging & Testing Fundamentals

## Objectives
- Phân biệt compile/syntax, runtime và logic errors.
- So sánh Expected với Actual.
- Tạo normal, invalid và boundary tests.
- Debug có phương pháp.

## Debug workflow
1. Reproduce.
2. Ghi Input.
3. Ghi Expected.
4. Ghi Actual.
5. Thu hẹp vùng lỗi.
6. Trace biến/condition.
7. Đưa ra một giả thuyết.
8. Sửa tối thiểu.
9. Retest case lỗi.
10. Chạy lại cases liên quan.

## Bug labs
1. Missing semicolon/bracket.
2. Assignment vs comparison.
3. Integer division.
4. Infinite loop.
5. Off-by-one.
6. Array index.
7. ATM boundary `<` vs `<=`.
8. Function trả sai giá trị.

## Test-case template
| ID | Input | Expected | Actual | Result | Note |
|---|---|---|---|---|---|

## Rule
Không sửa code chỉ vì "trông có vẻ sai". Trước hết phải tạo input tái hiện lỗi và Expected rõ ràng.

## Challenge
Nhận một chương trình có 3 lỗi thuộc 3 loại khác nhau. Lập bug notes và test chứng minh từng bản sửa.
