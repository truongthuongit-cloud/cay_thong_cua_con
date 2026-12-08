# Cây thông của con 🎄

Trang web nhỏ giúp bé (khoảng 4 tuổi) tập nói 8 câu tiếng Anh cho buổi diễn Giáng sinh. Mỗi câu con nói được, cây thông được treo thêm một quả châu. Đủ 8 câu thì ngôi sao trên đỉnh sáng lên, có nhạc mừng và con nhận một bằng khen.

Có hai trang, mỗi trang một bài 8 câu:

| Trang | Link | File | Màu |
|-------|------|------|-----|
| Bé trai | https://caythongcuabe.truongthuongit.name.vn/be-trai/ | `be-trai/index.html` | Xanh dương |
| Bé gái | https://caythongcuabe.truongthuongit.name.vn/be-gai/ | `be-gai/index.html` | Hồng |

Link gốc https://caythongcuabe.truongthuongit.name.vn tự chuyển sang trang bé trai, link cũ `/be-2/` tự chuyển sang `/be-gai/` (khai báo trong `vercel.json`).

Tên miền `caythongcuabe.truongthuongit.name.vn` trỏ về Vercel bằng một bản ghi CNAME đặt ở trang quản lý DNS của tên miền. Link cũ https://caythongcuacon.vercel.app vẫn chạy như trước. Tiến độ của bé lưu trên máy theo từng địa chỉ, nên ai đang dùng link cũ thì cứ dùng tiếp link cũ.

Mỗi trang lưu tên, ảnh, tiến độ và sao chăm chỉ riêng (tiền tố `xm_` và `xm2_` trong localStorage), nên hai bé dùng chung một máy cũng không lẫn.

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
4. **🎙️ Thu giọng con**: con nói, bấm "Dừng thu" (tối đa 8 giây), trang phát lại ngay. Sau đó có **▶️ Nghe con** và **🔁 Mẫu rồi tới con** để so với câu mẫu. Bản thu chỉ giữ trong lúc mở trang, không lưu và không gửi đi đâu.
5. **🎬 Diễn thử cả bài** đọc lần lượt 8 câu và chừa thời gian cho con nói sau mỗi câu.
6. **↺ Tập lại từ đầu** xóa tiến độ (có nút hoàn tác trong vài giây).

Cài đặt khác:

- **Ngày diễn:** chọn ngày, đầu trang hiện "🎭 Còn N ngày nữa là diễn!".
- **Sao chăm chỉ:** mỗi ngày con nói được đủ 8 câu (bấm ⭐ cho từng câu, kể cả câu đã treo châu) là hái một sao và mở bằng khen ghi "Ngôi sao chăm chỉ thứ N". Dưới cây hiện số câu đã nói trong ngày. Cây thông giữ nguyên các quả châu, chỉ xóa khi bấm "Tập lại từ đầu".
- **Ảnh của con:** ảnh nằm trên đỉnh cây, đội mũ Noel, hiện lên chúc mừng và in trên bằng khen. Ảnh chỉ lưu trong trình duyệt của máy đang dùng, không tải lên đâu cả.
- **Tốc độ đọc, nhạc và đèn** chọn được ở phần cài đặt.
- **Dùng không cần mạng:** mở link một lần là máy lưu lại. Có thể thêm vào màn hình chính như một app (Android: nút "Thêm vào màn hình chính"; iPhone: Safari → Chia sẻ → "Thêm vào MH chính").

## Giọng đọc và micro

- **Giọng mẫu Ava:** mọi câu và mọi từ đã có sẵn file trong `audio/`, đọc bằng giọng Ava (Microsoft Edge), nên điện thoại nào cũng nghe cùng một giọng tự nhiên. File được tạo một lần bằng `tools/make-voices.js` và lưu trong repo; trang không gọi dịch vụ nào lúc chạy. Xem [audio/README.md](audio/README.md) để tạo lại khi đổi câu.
- **🐢 Chậm** đọc từng từ một, nghỉ giữa các từ.
- Câu nào không có file thì trang dùng giọng tiếng Anh có sẵn của máy.
- Khi mở trang dưới dạng artifact trên Claude, trang có thêm bốn giọng cô giáo của Claude và **nhận diện giọng nói**: bật "Máy tự nghe con nói" thì máy tự treo châu khi nghe đúng khoảng 60% số từ.

## Cấu trúc

HTML, CSS, JavaScript thuần, không cần build.

| File | Vai trò |
|------|---------|
| `app.js`, `app.css` | Code và giao diện chung cho mọi bé |
| `be-trai/index.html`, `be-gai/index.html` | Trang của từng bé: chỉ khai báo `window.KID` (màu `kid`, tiền tố lưu trữ `ns`, dòng ghi nguồn `credit`, 8 câu `sentences`), thẻ xem trước khi gửi link và manifest |
| `be-*/manifest.webmanifest`, `sw.js` | Thêm vào màn hình chính, dùng không cần mạng |
| `img/` | Hình xem trước khi gửi link (`og-*.png`) và icon; vẽ lại bằng `tools/make-images.ps1` |
| `audio/` | Giọng đọc mẫu Ava: file câu, `words/` file từng từ; tạo lại bằng `tools/make-voices.js` |
| `index.html` | Trang chọn bé khi mở file trực tiếp trên máy (trên Vercel link gốc chuyển sang bé trai) |

Thêm bé mới: chép một thư mục `be-*`, đổi `kid`/`ns`/`sentences`, thêm màu cho `data-kid` mới trong `app.css`, thêm trang vào `CORE` của `sw.js`.

## Deploy

Trang được deploy lên Vercel (project `cay_thong_cua_con`, gói Hobby miễn phí) dạng static site, **deploy tay từ máy**. Repo không nối với Vercel, vì repo dùng chuẩn SHA-256 mà Vercel chưa clone được, nên push lên GitHub không tự deploy. Sau khi sửa, chạy trong thư mục repo:

```powershell
vercel deploy --prod
```
