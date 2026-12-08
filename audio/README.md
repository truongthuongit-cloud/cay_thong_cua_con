# Giọng đọc mẫu thu sẵn

Thư mục này chứa giọng đọc mẫu do ba mẹ hoặc cô giáo tự thu. Câu nào có file thì trang phát file đó khi bấm **🔊 Nghe** / **🐢 Chậm** / **🎬 Diễn thử**. Câu nào chưa có file thì trang dùng giọng tiếng Anh có sẵn của máy.

## Cần thu 12 câu

| File | Câu | Trang |
|------|-----|-------|
| `hello-everyone.mp3` | Hello everyone | cả hai |
| `my-name-is.mp3` | My name is | cả hai (tên của bé đọc nối theo bằng giọng máy) |
| `we-are-from-class-c.mp3` | We are from class C | cả hai |
| `merry-christmas-everyone.mp3` | Merry Christmas everyone | cả hai |
| `christmas-is-coming.mp3` | Christmas is coming | bé trai |
| `i-like-christmas-tree.mp3` | I like Christmas tree | bé trai |
| `i-make-cards-for-my-family.mp3` | I make cards for my family | bé trai |
| `i-hope-my-family-is-happy.mp3` | I hope my family is happy | bé trai |
| `i-feel-happy.mp3` | I feel happy | bé gái |
| `i-like-christmas-songs.mp3` | I like Christmas songs | bé gái |
| `i-wish-for-a-new-toy.mp3` | I wish for a new toy | bé gái |
| `i-wish-everyone-a-happy-day.mp3` | I wish everyone a happy day | bé gái |

Tên file là câu tiếng Anh viết thường, bỏ dấu câu, nối bằng dấu gạch ngang. Nhận các đuôi `.mp3`, `.m4a` (ghi âm iPhone), `.aac`, `.ogg`, `.wav`, `.webm`.

## Gợi ý khi thu

- Đọc chậm, rõ, vui vẻ, mỗi file một câu, cắt bớt khoảng lặng ở đầu và cuối.
- Thu ở chỗ yên tĩnh, điện thoại cách miệng khoảng một gang tay.

## Thêm file vào trang

1. Chép file vào thư mục này.
2. Thêm tên file vào `index.json`, ví dụ: `["hello-everyone.mp3", "my-name-is.m4a"]`.
3. Nếu **thay** một file đã có (giữ nguyên tên), đổi `CACHE` trong `sw.js` (ví dụ `cay-thong-v1` thành `cay-thong-v2`), để máy đã lưu bản cũ tải lại bản mới.
4. Deploy: `vercel deploy --prod`.
