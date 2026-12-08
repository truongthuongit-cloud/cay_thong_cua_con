# Giọng đọc mẫu thu sẵn

Thư mục này chứa giọng đọc mẫu, tạo sẵn một lần bằng giọng **Ava** (Microsoft Edge, `en-US-AvaNeural`) và lưu luôn trong repo. Trang chỉ phát file, không gọi dịch vụ nào lúc chạy, và lưu sẵn mọi file trên máy để mất mạng vẫn nghe được.

- `*.mp3`: mỗi câu một file, dùng cho **🔊 Nghe** và **🎬 Diễn thử**. Với câu "My name is", tên của bé được đọc nối theo bằng giọng máy.
- `words/*.mp3`: mỗi từ một file, đọc chậm hơn. Nút **🐢 Chậm** phát lần lượt từng từ, nghỉ giữa các từ.
- `index.json`: danh sách mọi file. Trang chỉ dùng file có trong danh sách này.

Câu nào không có file thì trang dùng giọng tiếng Anh có sẵn của máy.

Tên file là câu (hoặc từ) tiếng Anh viết thường, bỏ dấu câu, nối bằng dấu gạch ngang, ví dụ `i-like-christmas-tree.mp3`.

## Tạo lại khi đổi hoặc thêm câu

Script `tools/make-voices.js` đọc mọi câu trong `be-*/index.html`, tạo lại toàn bộ file câu, file từ và `index.json`. Nó cũng cắt bớt khoảng lặng ở đầu và cuối file. Chỉ câu tiếng Anh được gửi đi, không gửi tên hay ảnh của bé.

```powershell
npm install --prefix $env:TEMP\edge-tts msedge-tts
$env:NODE_PATH = "$env:TEMP\edge-tts\node_modules"
node tools/make-voices.js
```

Đổi giọng hoặc tốc độ: `node tools/make-voices.js en-US-AnaNeural -10%`.

Sau khi tạo lại, đổi `CACHE` trong `sw.js` (ví dụ `cay-thong-v3` thành `cay-thong-v4`) để máy đã lưu bản cũ tải bản mới, rồi deploy: `vercel deploy --prod`.

## Muốn dùng giọng tự thu

Chép file thu (`.mp3`, `.m4a`, `.aac`, `.ogg`, `.wav`, `.webm`) vào đây, đặt đúng tên theo câu, thêm tên vào `index.json`, đổi `CACHE` trong `sw.js` rồi deploy. Nên đọc chậm, rõ, cắt bớt khoảng lặng. Khi dùng giọng tự thu cho một câu, nút **🐢 Chậm** của câu đó phát file câu ở tốc độ chậm nếu thiếu file từ.
