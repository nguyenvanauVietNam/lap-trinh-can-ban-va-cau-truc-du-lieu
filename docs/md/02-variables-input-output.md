# 02 - Input, Output, Variables & Data Types

## Objectives
- Khai báo, khởi tạo và thay đổi biến.
- Chọn kiểu dữ liệu phù hợp.
- Nhập/xuất dữ liệu console.
- Hiểu scope và type conversion ở mức cơ bản.

## Core concepts
Variable là vùng nhớ có tên dùng lưu giá trị. Phân biệt declaration, initialization và assignment.

| Concept | C++ | Java |
|---|---|---|
| integer | int | int |
| large integer | long long | long |
| decimal | double | double |
| boolean | bool | boolean |
| character | char | char |
| text | string | String |

## Worked example
Bài toán: nhập chiều dài và rộng, tính diện tích.

IPO:
- Input: length, width
- Process: area = length * width
- Output: area

## Practice
1. Age Calculator: năm hiện tại - năm sinh.
2. Rectangle: diện tích + chu vi.
3. Celsius -> Fahrenheit: `F = C * 9 / 5 + 32`.
4. BMI: `weight / (height * height)`.
5. Coffee Bill: quantity * unitPrice.
6. Time Converter: tổng giây -> giờ/phút/giây.

## Common mistakes
- Integer division làm mất phần thập phân.
- Dùng biến trước khi có giá trị hợp lệ.
- Nhầm `=` với ý nghĩa so sánh.
- Input kiểu số nhưng người dùng nhập text.

## Challenge
Tính tổng hóa đơn gồm giá, số lượng và phần trăm giảm giá. In subtotal, discount và final total.
