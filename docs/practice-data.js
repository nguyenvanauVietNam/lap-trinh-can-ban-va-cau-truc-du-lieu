"use strict";

const foundationPractice = {
  "01": {
    visual: { title: "Từ mã nguồn đến kết quả", flow: ["Lưu mã nguồn", "Biên dịch hoặc khởi chạy bằng trình thông dịch", "Chạy chương trình và đối chiếu đầu ra"] },
    quiz: ["Bạn sửa thông báo trong tệp C++ và lưu lại, nhưng chạy chương trình vẫn thấy thông báo cũ. Tệp thực thi đang dùng là bản cũ. Bạn cần làm gì?", ["Đổi tên tệp thực thi", "Biên dịch lại rồi chạy đúng tệp vừa tạo", "Đổi thư mục lưu mã nguồn"], 1, "Trình biên dịch tạo tệp thực thi mới từ mã nguồn đã sửa."],
    task: ["Phiếu giới thiệu hai dòng", "Viết chương trình in đúng hai dòng: Hoc vien: Lan và Bai hoc: 01.", "Dùng hai lệnh in hoặc ký tự xuống dòng. So sánh từng dòng với đề.", "Dòng 1 là Hoc vien: Lan. Dòng 2 là Bai hoc: 01, giữ số 0 ở đầu."]
  },
  "02": {
    visual: { title: "Đổi phút sang giờ và phút", flow: ["Nhập tổng số phút", "Chia nguyên cho 60 để lấy giờ", "Lấy phần dư khi chia cho 60 để lấy phút"] },
    quiz: ["Hộp đựng 8 bút. Có 19 bút, cần ghi số hộp đã đầy và số bút lẻ. Kết quả nào đúng?", ["2 hộp, 3 bút lẻ", "3 hộp, 2 bút lẻ", "2 hộp, 2 bút lẻ"], 0, "19 = 2 × 8 + 3. Thương là số hộp đầy và phần dư là số bút lẻ."],
    task: ["Tách số phút", "Nhập một số nguyên không âm, in hai số giờ và phút trên cùng một dòng.", "Dùng phép chia lấy thương nguyên và phép chia lấy dư.", "125 → 2 5, 60 → 1 0, 0 → 0 0."]
  },
  "03": {
    visual: { title: "Phân nhánh theo ngưỡng", decision: ["Nhập số lượng sách", "Số lượng ≥ 5?", "Có · giảm 10%", "Không · giữ nguyên giá"] },
    quiz: ["Chính sách giảm giá áp dụng từ 5 quyển trở lên. Với đúng 5 quyển, chương trình phải chọn nhánh nào?", ["Giữ nguyên giá", "Báo nhập lại", "Giảm 10%"], 2, "Điều kiện ≥ bao gồm cả giá trị bằng 5."],
    task: ["Tính giá vé theo tuổi", "Vé miễn phí dưới 6 tuổi, 30.000 đồng từ 6 đến 17, 50.000 đồng từ 18 trở lên. Từ chối tuổi âm.", "Kiểm tra dữ liệu âm trước. Xếp các ngưỡng tăng dần để mỗi đầu vào đi vào đúng một nhánh.", "−1 → từ chối, 5 → 0, 6 → 30000, 17 → 30000, 18 → 50000."]
  },
  "04": {
    visual: { title: "Giá trị tổng sau mỗi lượt cộng", unit: "Tổng", rows: [["Cộng 1", 1], ["Cộng 2", 3], ["Cộng 3", 6], ["Cộng 4", 10]] },
    quiz: ["Khởi tạo tổng bằng 0 rồi cộng lần lượt 1, 2, 3, 4. Khi vừa cộng 3 xong, tổng là bao nhiêu?", ["3", "6", "10"], 1, "Biến tổng giữ lại các lượt trước nên sau lượt 3 có 1 + 2 + 3 = 6."],
    task: ["Đếm bội số trong khoảng", "Nhập N ≥ 0. Dùng vòng lặp đếm các số chia hết cho 3 trong đoạn 1 đến N, tính cả N.", "Kiểm tra phần dư khi chia cho 3. Đối chiếu với N chia nguyên cho 3.", "0 → 0, 2 → 0, 3 → 1, 10 → 3."]
  },
  "05": {
    visual: { title: "Đường đi của dữ liệu qua một hàm", flow: ["Hàm chính đọc hai kích thước", "Hàm tính diện tích nhận rộng và dài", "Hàm chính nhận kết quả và in ra"] },
    quiz: ["Muốn dùng lại hàm tính diện tích trong ba chương trình có cách hiển thị khác nhau, hàm nên làm gì?", ["Trả về diện tích", "Tự đọc dữ liệu từ bàn phím", "In kết quả và thoát chương trình"], 0, "Trả về giá trị để nơi gọi quyết định cách sử dụng hoặc hiển thị."],
    task: ["Tách hàm tính phí giao hàng", "Viết hàm fee(distanceKm) trả 15.000 đồng cho 3 km đầu. Mỗi km nguyên vượt ngưỡng thêm 4.000 đồng. Hàm chính đọc và kiểm tra khoảng cách dương.", "Tách quy tắc tính tiền khỏi nhập xuất. Dùng khoảng cách trừ 3 cho phần vượt ngưỡng.", "1 km → 15000, 3 km → 15000, 5 km → 23000. 0 km bị từ chối."]
  },
  "06": {
    visual: { title: "Chỉ số và giá trị trong mảng điểm", unit: "Điểm", rows: [["Chỉ số 0", 8], ["Chỉ số 1", 5], ["Chỉ số 2", 9], ["Chỉ số 3", 7]] },
    quiz: ["Mảng điểm trong biểu đồ đánh chỉ số từ 0. Phần tử có giá trị 9 ở chỉ số nào?", ["1", "2", "3"], 1, "9 nằm ở ô thứ ba tính từ trái, ứng với chỉ số 2."],
    task: ["Tìm vị trí điểm cao đầu tiên", "Đọc danh sách điểm rồi in chỉ số của điểm ≥ 8 đầu tiên. In −1 nếu không có.", "Duyệt từ chỉ số 0 và dừng ngay khi gặp phần tử thỏa điều kiện.", "[6, 8, 9] → 1, [8, 7] → 0, [5, 6] → −1, [] → −1."]
  },
  "07": {
    visual: { title: "Lưu đồ tính phí gửi xe theo giờ", decision: ["Nhập số giờ nguyên dương", "Số giờ ≤ 2?", "Có · trả 5.000 đồng", "Không · 5.000 + 3.000 × (giờ − 2)"] },
    quiz: ["Theo lưu đồ, gửi xe đúng 2 giờ phải trả bao nhiêu?", ["3.000 đồng", "8.000 đồng", "5.000 đồng"], 2, "Đúng 2 giờ vẫn đi qua nhánh ≤ 2."],
    task: ["Vẽ ra trước khi viết mã", "Vẽ lưu đồ tính phí như hình rồi bổ sung nhánh báo lỗi cho đầu vào bằng 0 hoặc âm. Viết giả mã tương ứng.", "Đặt nhánh kiểm tra dữ liệu hợp lệ ngay sau bước nhập.", "0 → lỗi, 1 → 5000, 2 → 5000, 3 → 8000, 5 → 14000."]
  },
  "08": {
    visual: { title: "Chu trình xử lý lỗi", flow: ["Ghi đầu vào, đầu ra mong đợi và đầu ra thực tế", "Tạo ca nhỏ nhất còn tái hiện lỗi", "Sửa lỗi rồi chạy lại ca lỗi và các ca cũ"] },
    quiz: ["Vòng lặp cộng bỏ sót phần tử cuối. Ca nào dễ nhất để cô lập lỗi này?", ["[7], mong đợi 7", "[0], mong đợi 0", "[], mong đợi 0"], 0, "Với một phần tử khác 0, việc bỏ sót nó tạo ra sai lệch rõ ràng."],
    task: ["Săn lỗi ranh giới ở bộ đếm", "Một hàm phải đếm số phần tử ≥ 5 nhưng đang dùng điều kiện > 5. Viết ba ca để tái hiện lỗi, kiểm tra ca hợp lệ và kiểm tra dữ liệu rỗng.", "Có ít nhất một ca đầu vào chỉ chứa giá trị đúng ranh giới 5.", "[5] → 1, [4, 6] → 1, [] → 0."]
  },
  "09": {
    visual: { title: "Đối chiếu hai bản cài đặt", flow: ["Chốt đầu vào và đầu ra chung", "Viết hai bản bằng hai ngôn ngữ", "Chạy cùng bộ test và so kết quả"] },
    quiz: ["Khi chuyển bài tìm kiếm từ Java sang C++, thông tin nào cần giữ để hai bản tương đương?", ["Tên IDE", "Quy ước chỉ số và kết quả khi không tìm thấy", "Số dòng mã chính xác"], 1, "Giao ước đầu ra phải giống nhau dù cú pháp cài đặt khác nhau."],
    task: ["Đổi ngôn ngữ, giữ hành vi", "Viết hàm đếm phần tử âm cho C++ và Java. Có thể đối chiếu thêm bằng C# hoặc Python; dùng lại cùng bộ test.", "Dùng điều kiện value < 0 và khởi tạo bộ đếm bằng 0.", "[−2, 0, 3, −1] → 2, [0, 2] → 0, [] → 0."]
  },
  "10": {
    visual: { title: "Biến động số dư của giao dịch hợp lệ", unit: "Nghìn đồng", rows: [["Ban đầu", 500], ["Sau nạp 200", 700], ["Sau rút 300", 400]] },
    quiz: ["Số dư là 400.000 đồng. Yêu cầu rút 450.000 đồng bị từ chối. Số dư tiếp theo là bao nhiêu?", ["0 đồng", "50.000 đồng", "400.000 đồng"], 2, "Chỉ cập nhật số dư sau khi vượt qua các bước kiểm tra."],
    task: ["Kiểm tra chuỗi giao dịch", "Mô phỏng số dư 500.000 đồng. Nạp 200.000, rút 300.000, thử rút 450.000 rồi in số dư sau từng yêu cầu.", "Mỗi thao tác dùng số dư mới nhất. Nếu số tiền không hợp lệ hoặc vượt số dư, giữ nguyên số dư.", "Lần lượt 700000, 400000, 400000. Giá trị 0 và số âm bị từ chối."]
  },
  "11": {
    visual: { title: "Luyện tập theo mức độ tăng dần", flow: ["Dự đoán đầu ra của dữ liệu mẫu", "Cài đặt và kiểm tra ca nhỏ", "Thử ca biên rồi mở rộng yêu cầu"] },
    quiz: ["Bài đếm chữ số phải coi 0 có một chữ số. Đầu vào nào cần có trong bộ test đầu tiên?", ["10", "0", "1000"], 1, "Vòng lặp chỉ chạy khi n > 0 có thể trả nhầm 0 cho chính giá trị này."],
    task: ["Tách và thống kê chữ số", "Nhập số nguyên không âm. In chữ số lớn nhất và số lần chữ số đó xuất hiện. Số 0 có một chữ số.", "Lấy chữ số cuối bằng phần dư khi chia cho 10. Khi gặp giá trị lớn hơn kỷ lục cũ, đặt số lần về 1.", "5155 → 5 3, 406 → 6 1, 222 → 2 3, 0 → 0 1."]
  },
  "12": {
    visual: { title: "Các bước thêm sinh viên", decision: ["Đọc mã và điểm của sinh viên", "Mã đã tồn tại?", "Có · báo trùng, giữ dữ liệu cũ", "Không · kiểm tra điểm rồi thêm nếu hợp lệ"] },
    quiz: ["Hệ thống từ chối mã trùng. Có S01 điểm 8, rồi thêm S01 điểm 9. Điểm khi tra S01 phải là bao nhiêu?", ["8", "9", "17"], 0, "Thao tác bị từ chối nên hồ sơ cũ được giữ lại."],
    task: ["Viết ca chấp nhận cho phiên bản đầu", "Đặc tả và cài thêm, tìm và thống kê số hồ sơ. Từ chối mã rỗng, mã trùng và điểm ngoài đoạn 0–10.", "Kiểm tra tính hợp lệ trước khi thay đổi danh sách. Viết ca chứa cả thao tác thành công lẫn thất bại.", "Thêm S01:8, thử thêm S01:9 và S02:11. Tìm S01 → 8, tìm S02 → không có, số hồ sơ → 1."]
  },
  "13": {
    visual: { title: "Vòng lặp học cùng trợ lý", flow: ["Tự thử và giữ lại ca lỗi nhỏ nhất", "Yêu cầu gợi ý dựa trên chứng cứ", "Tự sửa, chạy lại và giải thích"] },
    quiz: ["Chương trình báo sai với một dữ liệu. Thông tin nào giúp trợ lý gợi ý cách gỡ lỗi?", ["Chỉ tên bài", "Chỉ yêu cầu viết lại toàn bộ", "Đầu vào nhỏ, mong đợi, kết quả thực tế và đoạn mã liên quan"], 2, "Bộ thông tin này giúp kiểm tra giả thuyết và giới hạn phạm vi cần xem."],
    task: ["Thực hành hỏi gợi ý có kiểm chứng", "Chọn một lỗi trong bài mảng. Viết một câu hỏi chỉ xin gợi ý. Tự sửa, chạy lại ca lỗi và ca bình thường rồi giải thích.", "Ghi giả thuyết ban đầu và một phép thử có thể bác bỏ nó. Dùng dữ liệu giả lập.", "Ví dụ với [8], nếu hàm tìm ≥ 8 trả −1, thử kiểm tra điều kiện so sánh và xem vòng lặp có vào lượt đầu không."]
  }
};

const structurePractice = {
  "big-o": {
    visual: { title: "Số ô được kiểm tra khi tìm phần tử cuối", unit: "Số ô", rows: [["8 số · tuyến tính", 8], ["8 số · nhị phân", 4], ["16 số · tuyến tính", 16], ["16 số · nhị phân", 5]] },
    quiz: ["Theo biểu đồ, khi số phần tử tăng từ 8 lên 16, số ô cần kiểm tra của tìm kiếm nhị phân thay đổi thế nào?", ["Tăng từ 4 lên 8", "Tăng từ 4 lên 5", "Giữ nguyên ở 4"], 1, "Mỗi lượt loại gần một nửa vùng tìm kiếm. Trường hợp này gấp đôi dữ liệu chỉ thêm một lượt."],
    task: ["Kiểm tra ca tìm hụt", "Đếm số ô kiểm tra khi tìm 99 trong dãy đã sắp xếp 1 đến 16. So với tìm 16 và 8.", "Dùng điểm giữa làm tròn xuống, khoảng [lo, hi] bao gồm hai đầu.", "Tìm 99 hoặc 16 mất 16 lượt tuyến tính và 5 lượt nhị phân. Tìm 8 mất lần lượt 8 và 1."]
  },
  "array-list": {
    visual: { title: "Chèn vào mảng có sức chứa cố định", decision: ["Kiểm tra chỉ số chèn hợp lệ", "Còn ô trống?", "Có · dịch phải rồi ghi giá trị mới", "Không · báo đầy"] },
    quiz: ["Mảng có đủ chỗ, đang chứa [12, 7, 25]. Chèn 18 ở chỉ số 0 thì phải dịch bao nhiêu phần tử?", ["1", "2", "3"], 2, "Cả ba phần tử hiện có đều phải dịch sang phải một ô."],
    task: ["So sánh thêm đầu", "Ghi trạng thái mảng và danh sách đơn sau khi thêm 4 rồi 9 vào đầu [1, 2, 3]. Đếm số phần tử cũ bị dịch trong mảng.", "Vẽ mảng có năm ô và dùng thêm đầu, không giữ khoảng trống phía trước.", "Kết quả [9, 4, 1, 2, 3]. Mảng dịch 3 + 4 = 7 phần tử. Danh sách không dịch phần tử cũ."]
  },
  "stack-queue": {
    visual: { title: "Xử lý một phần tử trong queue", flow: ["Đọc phần tử đầu queue", "Lấy phần tử đầu ra để xử lý", "Cập nhật đầu queue sang phần tử đến tiếp theo"] },
    quiz: ["Thêm A, B, C vào queue rỗng, lấy một phần tử, rồi thêm D. Lần lấy kế tiếp trả về gì?", ["B", "C", "D"], 0, "Queue theo FIFO. Sau khi lấy A và thêm D, hàng đợi là B, C, D."],
    task: ["So sánh hai nhật ký", "Áp dụng cùng thao tác thêm A, B, lấy, thêm C, lấy vào hai cấu trúc đang rỗng. Ghi hai đầu ra của mỗi cấu trúc.", "Đánh dấu đầu queue và đỉnh stack sau mỗi thao tác.", "Stack lấy B rồi C. Queue lấy A rồi B."]
  },
  "hash": {
    visual: { title: "Số lần xuất hiện của mỗi khóa", unit: "Số lần", rows: [["Khóa 7", 3], ["Khóa 12", 2], ["Khóa 25", 1]] },
    quiz: ["Bảng có 5 ô, băm bằng key % 5. Ô 2 đã chứa 7, ô 3 trống. Khi chèn 12 bằng dò tuyến tính, 12 đi vào ô nào?", ["Ô 0", "Ô 2", "Ô 3"], 2, "12 băm vào ô 2, nhưng ô ấy đã chứa khóa khác nên thử tiếp ô 3."],
    task: ["Vẽ bảng sau ba va chạm", "Bắt đầu với 5 ô rỗng. Chèn 4, 9, 14 và 19 theo thứ tự bằng dò tuyến tính.", "Quấn về ô 0 sau ô 4. Ghi chỉ số bắt đầu và mỗi ô đã thử.", "Các ô 0 đến 4 chứa lần lượt 9, 14, 19, trống, 4."]
  },
  "tree": {
    visual: { title: "Một bước tìm kiếm trong BST", decision: ["So sánh khóa cần tìm với nút hiện tại", "Khóa bằng giá trị nút?", "Có · tìm thấy", "Không · đi trái nếu nhỏ hơn, đi phải nếu lớn hơn"] },
    quiz: ["Trong cây minh họa, đường tìm khóa 6 đi qua các nút nào?", ["8 → 10 → 14", "8 → 3 → 6", "8 → 3 → 1"], 1, "6 nhỏ hơn 8 nên rẽ trái, rồi lớn hơn 3 nên rẽ phải."],
    task: ["Nhận diện cây lệch", "Chèn 1, 2, 3, 4, 5 vào BST rỗng theo đúng thứ tự. Vẽ cây và ghi số nút được kiểm tra khi tìm 5.", "Mỗi khóa mới lớn hơn tất cả khóa đang có nên đi liên tục về bên phải.", "Đường đi 1 → 2 → 3 → 4 → 5, so sánh với 5 nút. Chiều cao tính theo cạnh là 4."]
  },
  "heap-graph": {
    visual: { title: "Khoảng cách BFS tính từ A trong đồ thị minh họa", unit: "Số cạnh", rows: [["A", 0], ["B", 1], ["C", 1], ["D", 2], ["E", 3]] },
    quiz: ["Nếu thêm cạnh trực tiếp A–D, khoảng cách ngắn nhất từ A đến E là bao nhiêu cạnh?", ["1", "2", "3"], 1, "Có đường mới A–D–E gồm hai cạnh, và A chưa nối trực tiếp với E."],
    task: ["Theo dõi min-heap sau khi lấy gốc", "Cho min-heap [1, 3, 2, 7, 5, 4, 6]. Vẽ các lần đổi chỗ sau khi đưa 6 lên gốc, rồi ghi mảng cuối.", "So sánh với con nhỏ hơn trước. Nếu một nút chỉ có một con, so sánh với con đó.", "Đổi 6 với 2, rồi đổi 6 với 4. Kết quả hợp lệ của quy trình này là [2, 3, 4, 7, 5, 6]."]
  },
  "sort-search": {
    visual: { title: "Thu hẹp khoảng trong tìm kiếm nhị phân", flow: ["Giữ khoảng chỉ số chưa loại", "So sánh phần tử giữa với giá trị cần tìm", "Bỏ nửa không thể chứa kết quả, lặp lại nếu còn phần tử"] },
    quiz: ["Cần tìm một giá trị trong mảng chưa sắp xếp. Thuật toán nào dùng ngay được cho mảng bất kỳ?", ["Tìm kiếm tuyến tính", "Tìm kiếm nhị phân", "Tìm vị trí đầu ≥ x bằng nhị phân"], 0, "Tuyến tính có thể kiểm tra từng phần tử mà không giả định thứ tự."],
    task: ["Lưu chỉ số gốc sau khi sắp xếp", "Cho [5, 2, 5, 1]. Tạo các cặp (giá trị, chỉ số gốc) và sắp theo giá trị ổn định. Tìm lần xuất hiện đầu của 5 trong mảng đã sắp.", "Các giá trị bằng nhau giữ thứ tự gốc. Chỉ số đếm từ 0.", "Các cặp (1, 3), (2, 1), (5, 0), (5, 2). Vị trí tìm được là 2, chỉ số gốc là 0."]
  },
  "du-an": {
    visual: { title: "Lưu đồ xử lý tác vụ kế tiếp", decision: ["Đọc đầu của hàng đợi ưu tiên", "Tác vụ còn hiệu lực trong bảng tra cứu?", "Có · xử lý và cập nhật trạng thái", "Không · bỏ qua và thử mục tiếp theo"] },
    quiz: ["A đến trước B, cả hai cùng mức ưu tiên. Cần thêm thông tin nào vào khóa ưu tiên để luôn lấy A trước?", ["Tên máy", "Số lượt đã hủy", "Số thứ tự đến"], 2, "Ưu tiên theo cặp (mức, thứ tự đến) sẽ giữ đúng quy tắc đến trước."],
    task: ["Tập chạy lệnh trước khi cài đặt", "Thêm A mức 2, B mức 1, C mức 1. Hủy B rồi thêm lại B mức 3. Ghi ba kết quả NEXT.", "Giữ số thứ tự riêng cho mỗi lượt thêm để bỏ qua bản B cũ đã hủy.", "NEXT trả C, A, B. NEXT lần thứ tư phải báo hàng đợi rỗng."]
  }
};
