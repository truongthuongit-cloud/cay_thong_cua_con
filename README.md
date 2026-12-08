# Cây thông của con 🎄

Trang web nhỏ giúp bé (khoảng 4 tuổi) tập nói 8 câu tiếng Anh cho buổi diễn Giáng sinh. Mỗi câu con nói được, cây thông được treo thêm một quả châu. Đủ 8 câu thì ngôi sao trên đỉnh sáng lên, có nhạc mừng và con nhận một bằng khen.

Có hai trang, mỗi trang một bài 8 câu:

| Trang | Link | File |
|-------|------|------|
| Bé trai | https://caythongcuacon.vercel.app/be-trai | `index.html` |
| Bé gái | https://caythongcuacon.vercel.app/be-gai/ | `be-gai/index.html` |

Link gốc https://caythongcuacon.vercel.app vẫn mở trang bé trai (`/be-trai` là đường dẫn phụ khai báo trong `vercel.json`). Link cũ `/be-2/` tự chuyển sang `/be-gai/`.

Mỗi trang lưu tên, ảnh và tiến độ riêng (tiền tố `xm_` và `xm2_` trong localStorage), nên hai bé dùng chung một máy cũng không lẫn.

## 8 câu của bé trai

| # | Tiếng Anh | Nghĩa | Cử chỉ |
|---|-----------|-------|--------|
| 1 | Hello everyone | Xin chào mọi người | Vẫy tay thật to |
| 2 | My name is … | Tên con là … | Đặt tay lên ngực, chỉ vào mình |
| 3 | We are from class C | Chúng con học lớp C | Dang hai tay, tay làm chữ C |
| 4 | Christmas is coming | Giáng sinh sắp đến rồi | Hai tay vẫy gọi về phía mình |
| 5 | I like Christmas tree | Con thích cây thông Noel | Hai tay chụm thành hình tam giác trên đầu |
| 6 | I make cards for my family | Con làm thiệp tặng gia đình | Làm động tác cắt dán, rồi đưa thiệp ra |
| 7 | I hope my family is happy | Con mong gia đình luôn vui | Hai tay làm hình trái tim |
| 8 | Merry Christmas everyone | Chúc mọi người Giáng sinh vui vẻ | Giơ hai tay lên cao, cười thật tươi |

Câu tiếng Anh theo bài của Teacher Emie, lớp C.

## 8 câu của bé gái

| # | Tiếng Anh | Nghĩa | Cử chỉ |
|---|-----------|-------|--------|
| 1 | Hello everyone | Xin chào mọi người | Vẫy tay thật to |
| 2 | My name is … | Tên con là … | Đặt tay lên ngực, chỉ vào mình |
| 3 | We are from class C | Chúng con học lớp C | Dang hai tay, tay làm chữ C |
| 4 | I feel happy | Con thấy vui lắm | Hai tay đặt lên má, cười thật tươi |
| 5 | I like Christmas songs | Con thích bài hát Giáng sinh | Lắc lư theo nhạc, tay cầm micro tưởng tượng |
| 6 | I wish for a new toy | Con ước có một món đồ chơi mới | Chắp hai tay trước ngực, nhắm mắt ước |
| 7 | I wish everyone a happy day | Con chúc mọi người một ngày vui vẻ | Dang hai tay về phía mọi người |
| 8 | Merry Christmas everyone | Chúc mọi người Giáng sinh vui vẻ | Giơ hai tay lên cao, cười thật tươi |

## Cách dùng

1. Nhập **tên của con** ở phần cài đặt cuối trang, câu 2 sẽ thành "My name is …" với tên con.
2. Bấm **🔊 Nghe** (hoặc **🐢 Chậm**) để con nghe câu mẫu, chữ được tô sáng theo giọng đọc.
3. Con nói theo. Ba mẹ nghe thấy đúng thì bấm **⭐ Con nói được!** để treo châu.
4. **🎬 Diễn thử cả bài** đọc lần lượt 8 câu và chừa thời gian cho con nói sau mỗi câu.
5. **↺ Tập lại từ đầu** xóa tiến độ (có nút hoàn tác trong vài giây).

Cài đặt khác:

- **Ảnh của con:** ảnh nằm trên đỉnh cây, đội mũ Noel, hiện lên chúc mừng và in trên bằng khen. Ảnh chỉ lưu trong trình duyệt của máy đang dùng, không tải lên đâu cả.
- **Giọng cô giáo, tốc độ đọc, nhạc và đèn** chọn được ở phần cài đặt.
- **Tiến độ** được lưu trong trình duyệt, mở lại vẫn còn.

## Giọng đọc và micro

- Trên trang web thường (như link Vercel ở trên), trang dùng giọng tiếng Anh có sẵn của trình duyệt. Bốn nút giọng nghe giống nhau, và ba mẹ chấm bằng tay.
- Khi mở trang dưới dạng artifact trên Claude, trang có thêm giọng cô giáo của Claude và **nhận diện giọng nói**: bật "Máy tự nghe con nói" thì máy tự treo châu khi nghe đúng khoảng 60% số từ.

## Cấu trúc

Mỗi trang nằm gọn trong một file HTML (HTML, CSS, JavaScript thuần), không cần build. Mở trực tiếp file trong trình duyệt cũng chạy được. Hai file giống nhau, chỉ khác danh sách câu `S`, tiền tố lưu trữ `NS`, dòng ghi nguồn ở cuối trang và màu (bé trai nền xanh dương, bé gái nền hồng); sửa giao diện thì nhớ sửa cả hai.

## Deploy

Trang được deploy lên Vercel dạng static site, **deploy tay từ máy** (push lên GitHub không tự deploy, vì repo dùng chuẩn SHA-256 mà Vercel chưa clone được). Sau khi sửa, chạy trong thư mục repo:

```powershell
vercel deploy --prod
```
