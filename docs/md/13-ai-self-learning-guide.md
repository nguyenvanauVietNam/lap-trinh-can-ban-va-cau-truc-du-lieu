# 13 - Learning Programming with AI

## Principle
AI là tutor/reviewer/debug assistant, không phải máy cung cấp đáp án để copy.

## Prompt: Socratic tutor
```text
Tôi đang học lập trình căn bản. Không đưa solution ngay.
Hãy hỏi tôi Input, Output và Rules trước.
Sau đó chỉ đưa Hint 1. Nếu tôi vẫn bí mới đưa Hint 2.
Chỉ đưa solution khi tôi yêu cầu.
```

## Prompt: Debug
```text
Đây là code, input, expected và actual của tôi.
1. Chỉ ra vùng có khả năng lỗi.
2. Giải thích nguyên nhân.
3. Cho một test case chứng minh.
4. Đề xuất thay đổi tối thiểu.
5. Không rewrite toàn bộ chương trình nếu không cần.
```

## Prompt: Test review
```text
Review test cases của tôi. Tìm các normal, invalid và boundary case còn thiếu. Không sửa code.
```

## Prompt: Explain my code
```text
Hãy hỏi tôi giải thích từng function trước. Sau câu trả lời của tôi, chỉ ra phần hiểu đúng, phần thiếu và cho một câu hỏi kiểm tra tiếp theo.
```

## AI safety for learning
- Không đưa credentials, source code bí mật hay dữ liệu cá nhân vào công cụ AI không được phép.
- Luôn compile/run để kiểm chứng code AI.
- Với output bất ngờ, quay lại requirement và test thay vì tin lời giải thích tự động.

## Graduation rule
Học viên chỉ được xem là hiểu bài khi có thể giải thích solution mà không cần nhìn câu trả lời AI.
