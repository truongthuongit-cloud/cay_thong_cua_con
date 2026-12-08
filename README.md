# Cây thông của con 🎄

Trang web nhỏ giúp bé (khoảng 4 tuổi) tập nói 8 câu tiếng Anh cho buổi diễn Giáng sinh. Mỗi câu con nói được, cây thông được treo thêm một quả châu. Đủ 8 câu thì ngôi sao trên đỉnh sáng lên, có nhạc mừng và con nhận một bằng khen.

**Mở trang:** https://caythongcuacon.vercel.app

## 8 câu của bé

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

Toàn bộ trang nằm trong một file `index.html` (HTML, CSS, JavaScript thuần), không cần build. Mở trực tiếp file trong trình duyệt cũng chạy được.

## Deploy

Trang được deploy lên Vercel dạng static site. Repo đã nối với Vercel, nên mỗi lần push lên nhánh `main` Vercel tự deploy bản mới lên https://caythongcuacon.vercel.app.

Muốn deploy tay từ máy (không qua GitHub):

```powershell
vercel deploy --prod
```
