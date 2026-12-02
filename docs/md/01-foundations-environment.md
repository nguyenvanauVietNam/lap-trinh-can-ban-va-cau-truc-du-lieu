# 01 - Foundations & Development Environment

## Learning objectives
- Phân biệt source code, compiler, runtime và executable/class.
- Mô tả Input -> Process -> Output.
- Tạo và chạy Hello World bằng C++ và Java.
- Nhận biết compiler error cơ bản.

## Concept
Máy tính không hiểu trực tiếp ý định của người viết chương trình. Ta biểu diễn chỉ thị bằng source code, sau đó compiler/runtime giúp hệ thống thực thi.

C++ cơ bản: source `.cpp` -> compiler -> executable.
Java cơ bản: source `.java` -> `javac` -> bytecode `.class` -> JVM.

## Setup đề xuất
- Editor: Visual Studio Code hoặc IntelliJ IDEA Community cho Java.
- C++: GCC/G++ hoặc compiler tương đương.
- Java: JDK.
- Terminal dùng để kiểm tra compile/run thay vì chỉ phụ thuộc nút Run của IDE.

## First commands
C++:
```bash
g++ main.cpp -o main
./main
```
Java:
```bash
javac Main.java
java Main
```

## Practice
### P01 Hello World
Tạo chương trình in `Hello, Programmer!` bằng cả hai ngôn ngữ.

### P02 Personal introduction
In tên, thành phố và mục tiêu học lập trình trên 3 dòng.

### P03 Break me, fix me
Chủ động xóa `;`, sai tên biến hoặc sai dấu ngoặc. Compile; đọc error; ghi dòng lỗi; sửa; compile lại.

### P04 Input -> Output
Nhập tên và năm sinh, in câu chào cùng năm sinh.

### Challenge
Không dùng nút Run của IDE. Tự compile và run từ terminal.

## Self-check
- Tôi giải thích được compile khác run thế nào.
- Tôi biết file source của C++ và Java.
- Tôi có thể đọc vị trí dòng lỗi từ compiler message.
