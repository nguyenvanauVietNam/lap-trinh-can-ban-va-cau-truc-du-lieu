"use strict";

const lessons = [
  {
    id: "big-o",
    title: "Nền tảng và Big-O",
    intro: "Cấu trúc dữ liệu quy định cách dữ liệu được tổ chức. Khi chọn cấu trúc, hãy xác định thao tác xuất hiện nhiều nhất và kích thước đầu vào n.",
    concepts: [
      "O(1) là chi phí hằng số, chẳng hạn đọc mảng theo chỉ số. O(n) tăng tuyến tính, chẳng hạn duyệt toàn bộ mảng.",
      "O(log n) thường xuất hiện khi mỗi bước loại khoảng một nửa dữ liệu. O(n log n) gặp ở merge sort, còn O(n²) gặp ở nhiều thuật toán dùng hai vòng lặp lồng nhau.",
      "Big-O mô tả mức tăng của chi phí khi n lớn. Hãy ghi riêng chi phí thời gian, bộ nhớ phụ và trường hợp đang xét."
    ],
    diagram: {
      rows: [["Tuyến tính", "3", "7", "9", "12", "18", "25", "31", "*42"], ["Nhị phân", "12", "→", "25", "→", "31", "→", "*42"]],
      caption: "Tìm 42 trong cùng một mảng đã sắp xếp. Mỗi ô thể hiện một phần tử được kiểm tra."
    },
    examples: [
      { key: "comparisons", title: "Đếm số phần tử được kiểm tra", description: "Tìm 42 bằng cách duyệt từ đầu và bằng tìm kiếm nhị phân. Mỗi lần kiểm tra một ô thì tăng bộ đếm tương ứng.", input: "[3, 7, 9, 12, 18, 25, 31, 42], đích 42", output: "8 4" }
    ],
    exercises: [
      { title: "Đo mức tăng khi n gấp đôi", task: "Đếm số ô được kiểm tra khi tìm n − 1 trong mảng 0 đến n − 1 với n lần lượt là 8, 16 và 32.", hint: "Giữ nguyên thuật toán và chỉ đổi n. Với tìm kiếm nhị phân, ghi số lần vào vòng lặp.", check: "Tuyến tính cho 8, 16, 32. Nhị phân cho 4, 5, 6 với cách chọn điểm giữa trong ví dụ." },
      { title: "Đếm cặp có tổng cho trước", task: "Với [1, 2, 2, 3, 4] và đích 5, đếm số cặp chỉ số i < j. So sánh cách hai vòng lặp với cách dùng bảng tần suất.", hint: "Khi đang đọc x, cộng số lần đã gặp đích − x trước khi ghi nhận x. Có thể quay lại bài này sau mô-đun bảng băm.", check: "Có 3 cặp. Thử mảng rỗng và [2, 2, 2] với đích 4, mong đợi lần lượt 0 và 3." }
    ]
  },
  {
    id: "array-list",
    title: "Mảng và danh sách liên kết",
    intro: "Mảng cho phép nhảy thẳng đến một chỉ số. Danh sách liên kết đi qua từng nút theo tham chiếu hoặc con trỏ.",
    concepts: [
      "Đọc theo chỉ số trong mảng mất O(1). Chèn hoặc xóa ở giữa có thể phải dịch O(n) phần tử.",
      "Thêm đầu danh sách đơn mất O(1). Xóa một nút ở giữa mất O(1) nếu đã có nút đứng trước. Tìm nút đứng trước có thể mất O(n).",
      "Danh sách đôi thêm liên kết prev. Danh sách vòng nối nút cuối về đầu. Với mảng động, việc tăng sức chứa đôi lúc phải sao chép toàn bộ phần tử."
    ],
    diagram: {
      rows: [["Trước khi chèn", "12", "7", "25", "trống"], ["Sau khi chèn", "12", "*18", "7", "25"], ["Danh sách đơn", "*18", "→", "12", "→", "7", "→", "null"]],
      caption: "Mảng chừa chỗ bằng cách dịch sang phải. Danh sách đặt nút mới trước đầu cũ."
    },
    examples: [
      { key: "array", title: "Chèn vào giữa mảng", description: "Chèn 18 tại chỉ số 1 khi mảng còn một ô trống. Dịch từ phải qua trái để bảo toàn dữ liệu. Bản Python dùng list có sẵn bốn ô để mô phỏng mảng cố định.", input: "[12, 7, 25, trống], index = 1", output: "12 18 7 25" },
      { key: "linked", title: "Thêm đầu danh sách đơn", description: "Cho nút 18 trỏ vào đầu cũ rồi đổi head sang nút mới. Phần duyệt in kết quả tốn O(n).", input: "12 → 7 → null, thêm 18", output: "18 12 7" }
    ],
    exercises: [
      { title: "Tự viết mảng động", task: "Cài append, insert và removeAt. Khi đầy, tăng gấp đôi sức chứa. Phân biệt số phần tử đang dùng và sức chứa.", hint: "Khởi tạo sức chứa ít nhất 1. Khi chèn, dịch từ cuối về trước. Khi xóa, dịch theo chiều ngược lại.", check: "Bắt đầu sức chứa 1, thêm 10, thêm 20, chèn 15 ở chỉ số 1, xóa chỉ số 0. Kết quả [15, 20]. Thử cả chỉ số ngoài phạm vi." },
      { title: "Đảo danh sách đơn tại chỗ", task: "Đảo 1 → 2 → 3 thành 3 → 2 → 1 trong O(n) thời gian và O(1) bộ nhớ phụ.", hint: "Dùng prev, current và next. Lưu nút kế tiếp trước khi đổi hướng liên kết current.next.", check: "Thử danh sách rỗng, một nút và ba nút. Nút cuối mới phải trỏ null." }
    ]
  },
  {
    id: "stack-queue",
    title: "Stack và Queue",
    intro: "Chọn stack khi phần tử mới nhất cần được lấy trước. Chọn queue khi phần tử đến sớm nhất cần được xử lý trước.",
    concepts: [
      "Stack theo LIFO với push, pop và peek. Dùng cho Undo, lời gọi hàm và kiểm tra ngoặc.",
      "Queue theo FIFO với enqueue, dequeue và peek. Dùng cho hàng chờ và duyệt đồ thị BFS.",
      "Mảng vòng giúp thêm và lấy ở hai đầu logic của queue trong O(1) với sức chứa cố định. Deque cho phép thêm hoặc xóa ở cả hai đầu."
    ],
    diagram: {
      rows: [["Stack · lấy ra", "12", "7", "*25"], ["Queue · lấy ra", "*12", "7", "25"], ["Queue · sau khi thêm 18", "*7", "25", "18"]],
      caption: "Ô màu vàng là phần tử sẽ được lấy tiếp theo. Ở hàng cuối, queue đã lấy 12 trước khi thêm 18."
    },
    examples: [
      { key: "brackets", title: "Kiểm tra ngoặc bằng stack", description: "Lưu ngoặc mở rồi so khớp với ngoặc đóng kế tiếp. Mẫu chỉ nhận sáu ký tự ngoặc và giới hạn 64 ngoặc mở chưa khớp để các bản cùng điều kiện.", input: "{[()]} và ([)]", output: "OK\nERROR" },
      { key: "queue", title: "Tái sử dụng một ô của queue vòng", description: "Lấy phần tử đầu rồi thêm 18 vào ô vật lý vừa trống. Phép chia dư giúp chỉ số quấn về đầu mảng.", input: "[12, 7, 25], lấy đầu rồi thêm 18", output: "12 | 7 25 18" }
    ],
    exercises: [
      { title: "Undo / Redo cho trình soạn thảo", task: "Mô phỏng TYPE, UNDO, REDO. Khi người dùng gõ sau Undo, xóa lịch sử Redo.", hint: "Dùng hai stack. Undo chuyển thao tác từ stack đã làm sang stack có thể làm lại.", check: "TYPE A, TYPE B, UNDO, TYPE C, REDO cho nội dung AC. Thử Undo khi lịch sử rỗng." },
      { title: "Queue vòng dùng được nhiều lượt", task: "Cài enqueue, dequeue, peek cho sức chứa 3. Quy định rõ hành vi khi đầy hoặc rỗng.", hint: "Dùng size phân biệt hai trạng thái. Đuôi logic kế tiếp là (front + size) % capacity.", check: "Thêm 1, 2, 3, lấy 1, thêm 4 rồi lấy liên tiếp sẽ nhận 2, 3, 4. Thử thêm vào queue đã đầy." }
    ]
  },
  {
    id: "hash",
    title: "Bảng băm",
    intro: "Bảng băm biến khóa thành vị trí tra cứu. Khóa khác nhau có thể rơi vào cùng vị trí, tạo ra va chạm.",
    concepts: [
      "Chaining gom các khóa va chạm vào cùng bucket. Open addressing tìm ô khác ngay trong bảng, chẳng hạn bằng dò tuyến tính.",
      "Tra cứu, chèn và xóa thường có chi phí trung bình O(1) với hàm băm phù hợp và hệ số tải được kiểm soát. Trường hợp xấu có thể là O(n).",
      "Dùng map khi cần ghép khóa với giá trị, dùng set khi chỉ cần biết khóa đã xuất hiện."
    ],
    diagram: {
      rows: [["Vị trí ban đầu", "7 % 5 = 2", "12 % 5 = 2", "25 % 5 = 0"], ["Sau khi dò", "0: 25", "1: trống", "*2: 7", "*3: 12", "4: trống"]],
      caption: "Khóa 12 va chạm với 7 tại ô 2 nên chuyển sang ô 3. Đây là bước dò tuyến tính của bản C/C++."
    },
    examples: [
      { key: "hash", title: "Đếm tần suất số nguyên", description: "C/C++ minh họa bảng năm ô với dữ liệu không âm và đủ chỗ. Ba bản còn lại dùng bảng băm thư viện để tập trung vào thao tác đếm.", input: "[7, 12, 7, 25, 12, 7]", output: "7=3 12=2 25=1" }
    ],
    exercises: [
      { title: "Cài bảng băm có thao tác xóa", task: "Dùng dò tuyến tính để cài put, get và remove. Giữ cho các khóa sau một ô đã xóa vẫn tìm được.", hint: "Phân biệt ô chưa từng dùng, ô đang chứa khóa và ô đánh dấu đã xóa. Dừng dò sau tối đa số ô của bảng.", check: "Với 5 ô, thêm 7, 12, 17 rồi xóa 7. 12 và 17 vẫn phải tìm được. Thử cập nhật giá trị một khóa đang có." },
      { title: "Tìm phần tử đầu tiên xuất hiện một lần", task: "Trả về phần tử xuất hiện đúng một lần sớm nhất theo thứ tự đầu vào. Trả về rỗng nếu không có.", hint: "Đếm bằng map trong lượt đầu. Duyệt lại dữ liệu gốc trong lượt hai để giữ thứ tự.", check: "[4, 2, 4, 3, 2, 8] cho 3. [4, 4] cho rỗng." }
    ]
  },
  {
    id: "tree",
    title: "Cây nhị phân và BST",
    intro: "Cây tổ chức dữ liệu theo quan hệ cha – con. Với BST trong bài này, mọi giá trị ở cây con trái nhỏ hơn nút gốc của cây con và mọi giá trị ở cây con phải lớn hơn.",
    concepts: [
      "Gốc có độ sâu 0. Lá là nút không có con. Với cách đếm theo cạnh, lá có chiều cao 0.",
      "Pre-order thăm gốc trước, in-order thăm gốc ở giữa, post-order thăm gốc sau. Level-order duyệt theo từng tầng bằng queue.",
      "Tìm, chèn và xóa trong BST tốn O(h) theo chiều cao h. Cây cân bằng cho O(log n), cây lệch có thể lên O(n). AVL và cây đỏ đen tự cân bằng."
    ],
    diagram: {
      nodes: [["8", 50, 17], ["3", 27, 47], ["10", 73, 47], ["1", 15, 78], ["6", 39, 78], ["14", 85, 78]],
      edges: [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5]],
      caption: "Gốc 8 có con trái 3 và con phải 10. Nút 3 có hai con 1 và 6, nút 10 có con phải 14. Duyệt trái, gốc, phải cho dãy tăng dần."
    },
    examples: [
      { key: "tree", title: "Duyệt in-order", description: "Tại mỗi nút, duyệt cây con trái, ghi nhận nút hiện tại rồi duyệt cây con phải. Mỗi nút được thăm một lần nên thời gian là O(n).", input: "BST trong hình", output: "1 3 6 8 10 14" }
    ],
    exercises: [
      { title: "Xóa nút có hai con trong BST", task: "Cài xóa cho nút lá, nút có một con và nút có hai con. Sau mỗi lần xóa, kiểm tra in-order.", hint: "Với hai con, thay giá trị bằng phần tử nhỏ nhất của cây con phải, rồi xóa phần tử đó khỏi cây con phải.", check: "Xóa 8 khỏi cây mẫu cho in-order 1 3 6 10 14. Thử xóa khóa không tồn tại và xóa gốc khi chỉ còn một nút." },
      { title: "Kiểm tra một cây có phải BST", task: "Phát hiện cả vi phạm xảy ra sâu trong cây con. Khóa trùng bị loại theo quy tắc BST của bài.", hint: "Truyền khoảng hợp lệ (cận dưới, cận trên) xuống từng nút. Nút bên trái của gốc còn phải tuân theo cận của gốc.", check: "Gốc 8, con trái 3, con phải của 3 là 9 phải cho false dù 9 > 3." }
    ]
  },
  {
    id: "heap-graph",
    title: "Heap và đồ thị",
    intro: "Heap giúp lấy phần tử ưu tiên nhất. Đồ thị mô tả quan hệ giữa các đỉnh và hỗ trợ bài toán tìm đường.",
    concepts: [
      "Min-heap giữ cha ≤ con. Với heap nhị phân lưu bằng mảng, con của i ở 2i + 1 và 2i + 2. Xem gốc O(1), thêm hoặc lấy gốc O(log n).",
      "Ma trận kề kiểm tra một cạnh trong O(1) và cần O(V²) ô. Danh sách kề cần O(V + E) không gian, phù hợp với đồ thị thưa.",
      "BFS dùng queue và tìm được đường ít cạnh nhất trong đồ thị không trọng số. DFS dùng stack hoặc đệ quy. Với danh sách kề, cả hai duyệt trong O(V + E)."
    ],
    diagram: {
      nodes: [["A", 12, 49], ["B", 34, 19], ["C", 34, 79], ["D", 62, 49], ["E", 86, 49]],
      edges: [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4]],
      caption: "Cạnh hai chiều trong ví dụ BFS gồm A–B, A–C, B–D, C–D và D–E. Từ A, các lớp lần lượt là {A}, {B, C}, {D}, {E}."
    },
    examples: [
      { key: "heap", title: "Lấy phần tử nhỏ nhất từ min-heap", description: "Bản C/C++ đưa ô cuối lên gốc rồi đổi với con nhỏ hơn cho đến khi heap hợp lệ. Các bản còn lại dùng hàng đợi ưu tiên hoặc heap thư viện.", input: "[1, 3, 2, 7, 5, 4, 6]", output: "1 2" },
      { key: "graph", title: "Đếm số cạnh từ A đến E bằng BFS", description: "Bản C/C++ dùng ma trận kề, các bản còn lại dùng danh sách kề. Đặt khoảng cách ngay khi đưa đỉnh vào queue để tránh thăm trùng.", input: "Đồ thị trong hình, A = 0, E = 4", output: "3" }
    ],
    exercises: [
      { title: "Giữ K phần tử lớn nhất khi dữ liệu đến dần", task: "Xử lý từng số của [7, 1, 8, 8, 4, 9] với K = 3 mà chỉ giữ tối đa K phần tử. Tính cả phần tử trùng.", hint: "Dùng min-heap cỡ K. Khi heap đầy, thay gốc nếu số mới lớn hơn gốc. Chi phí O(n log K) với K ≥ 2.", check: "Sau khi sắp xếp kết quả giảm dần, nhận [9, 8, 8]. Thử K = 0 và K lớn hơn số phần tử." },
      { title: "Khôi phục đường đi ngắn nhất", task: "Mở rộng BFS để in một đường đi từ A tới E và báo khi đích không tới được.", hint: "Lưu parent khi đưa đỉnh vào queue lần đầu. Lần theo parent từ đích về nguồn rồi đảo thứ tự.", check: "A–B–D–E và A–C–D–E đều hợp lệ. Bỏ cạnh D–E thì phải báo không có đường." }
    ]
  },
  {
    id: "sort-search",
    title: "Sắp xếp và tìm kiếm",
    intro: "Nếu dữ liệu chưa sắp xếp và chỉ tìm một lần, hãy cân nhắc duyệt tuyến tính. Khi tìm nhiều lần trên cùng dữ liệu đã sắp xếp, tìm kiếm nhị phân có lợi hơn.",
    concepts: [
      "Insertion sort ở đây ổn định vì phần tử bằng nhau giữ nguyên thứ tự. Chi phí tốt nhất O(n), xấu nhất O(n²), bộ nhớ phụ O(1).",
      "Merge sort thường cần O(n) bộ nhớ phụ trên mảng và mất O(n log n). Quick sort thông dụng có thời gian trung bình O(n log n), xấu nhất O(n²).",
      "Tìm nhị phân yêu cầu thứ tự đã biết. Với phần tử trùng, xác định rõ cần một vị trí bất kỳ, vị trí đầu hay vị trí cuối."
    ],
    diagram: {
      rows: [["Ban đầu", "12", "7", "25", "3"], ["Chèn 7", "*7", "12", "25", "3"], ["Chèn 25", "7", "12", "*25", "3"], ["Chèn 3", "*3", "7", "12", "25"]],
      caption: "Insertion sort mở rộng đoạn đã sắp xếp bên trái sau mỗi lượt."
    },
    examples: [
      { key: "sort", title: "Sắp xếp chèn", description: "Giữ giá trị đang chèn, dịch các phần tử lớn hơn nó sang phải, rồi đặt giá trị vào ô vừa tạo.", input: "[12, 7, 25, 3]", output: "3 7 12 25" },
      { key: "search", title: "Tìm lần xuất hiện đầu tiên", description: "Tìm chỉ số đầu tiên có giá trị lớn hơn hoặc bằng đích, rồi kiểm tra lại đúng bằng đích. Nếu không thấy, trả −1.", input: "[3, 7, 7, 12, 25], đích 7", output: "1" }
    ],
    exercises: [
      { title: "Đếm số lần xuất hiện trong O(log n)", task: "Đếm số lần x xuất hiện trong mảng đã sắp xếp mà không duyệt cả đoạn trùng.", hint: "Tìm vị trí đầu tiên ≥ x và vị trí đầu tiên > x. Hiệu hai vị trí là số lần xuất hiện.", check: "[3, 7, 7, 12, 25] cho 2 với x = 7 và 0 với x = 8. Thử mảng rỗng và mọi phần tử giống nhau." },
      { title: "Sắp xếp ổn định hồ sơ", task: "Cài merge sort theo điểm tăng dần. Hai hồ sơ cùng điểm phải giữ nguyên thứ tự đến.", hint: "Khi hai phần tử đầu có cùng điểm trong bước trộn, lấy phần tử từ nửa trái trước.", check: "[(A, 8), (B, 6), (C, 8)] ra [(B, 6), (A, 8), (C, 8)]." }
    ]
  },
  {
    id: "du-an",
    title: "Thực hành và dự án cuối khóa",
    intro: "Luyện ghép cấu trúc bằng một chương trình quản lý tác vụ nhỏ, rồi áp dụng cách tổ chức mã để ghép dự án THPT. Tác vụ có mã duy nhất, mức ưu tiên từ 1 đến 3. Số nhỏ được xử lý trước, cùng mức thì theo thứ tự đến.",
    concepts: [
      "Dùng queue cho từng mức nếu số mức cố định ít. Dùng priority queue với khóa ghép (mức, thứ tự đến) khi muốn một hàng đợi chung.",
      "Dùng map tra cứu mã và trạng thái. Chốt quy tắc với mã trùng, hủy tác vụ và hàng đợi rỗng trước khi viết code.",
      "Tiêu chí hoàn thành: có lệnh thêm, xem, xử lý và hủy tác vụ, bộ test cho trường hợp biên, cùng giải thích độ phức tạp của từng lệnh."
    ],
    diagram: {
      rows: [["Mức 1", "*B", "C"], ["Mức 2", "A"], ["Mức 3", "D"], ["Thứ tự xử lý", "*B", "→", "C", "→", "A", "→", "D"]],
      caption: "B và C cùng mức 1. B vào trước nên được xử lý trước C."
    },
    examples: [
      { key: "project", title: "Tạo lịch xử lý tác vụ", description: "C/C++ dùng một queue cho mỗi mức. C#, Java và Python dùng priority queue với chỉ số đến để phá hòa. Đây là phần xử lý thứ tự của dự án.", input: "A=2, B=1, C=1, D=3", output: "B C A D" }
    ],
    exercises: [
      { title: "Thêm hủy tác vụ và chặn mã trùng", task: "Mở rộng bằng ADD, NEXT, CANCEL và STATUS. Mã đang chờ không được thêm lại. Sau khi hủy, cho phép dùng lại mã.", hint: "Dùng map lưu mã và số thứ tự của lượt thêm còn hiệu lực. Nếu dùng heap, NEXT bỏ qua mục cũ khi số thứ tự khác giá trị trong map.", check: "ADD A mức 1, ADD B mức 2, CANCEL A, ADD A mức 3. NEXT hai lần phải ra B rồi A. Kiểm tra hủy mã vắng và NEXT khi rỗng." },
      { title: "Dự án thay thế: bản đồ các điểm ở Cần Thơ", task: "Cho một bản đồ tự tạo gồm các địa điểm và đường hai chiều. Nhập điểm đi, điểm đến, rồi in tuyến ít chặng nhất.", hint: "Dùng map đổi tên sang mã đỉnh, danh sách kề biểu diễn đường, BFS ghi parent để dựng tuyến.", check: "Kiểm tra tên lạ, điểm đi trùng điểm đến, đồ thị rời rạc và hai tuyến có cùng số chặng." }
    ]
  }
];
