// Tạo giọng đọc mẫu cho mọi câu của mọi bé, lưu vào audio/ (chỉ chạy khi đổi hoặc thêm câu).
// Dùng giọng Microsoft Edge qua gói npm không chính thức msedge-tts; chỉ gửi câu tiếng Anh, không gửi gì khác.
//
// Cài gói ở một thư mục tạm (không cài vào repo, để Vercel không phải build gì):
//   npm install --prefix $env:TEMP\edge-tts msedge-tts
//   $env:NODE_PATH = "$env:TEMP\edge-tts\node_modules"
// Chạy (trong thư mục repo):
//   node tools/make-voices.js                      -> giọng mặc định (Ava), ghi audio/*.mp3, từng từ đọc chậm
//                                                     audio/words/*.mp3, và cập nhật audio/index.json
//   node tools/make-voices.js en-US-AnaNeural -10% -> chọn giọng và tốc độ
//   node tools/make-voices.js <giọng> <tốc độ> <thư mục khác> "câu thử"  -> chỉ tạo một file nghe thử
const fs = require('fs'), path = require('path');
const { MsEdgeTTS, OUTPUT_FORMAT } = require('msedge-tts');

const VOICE = process.argv[2] || 'en-US-AvaNeural';
const RATE = process.argv[3] || '-10%';
const ROOT = path.join(__dirname, '..');
const OUT = process.argv[4] ? path.resolve(process.argv[4]) : path.join(ROOT, 'audio');
const ONE = process.argv[5];

// cùng quy tắc đặt tên file với app.js
const slug = t => t.toLowerCase().replace(/[^a-z\s]/g, '').trim().replace(/\s+/g, '-');

function sentences() {
  const set = new Set();
  for (const d of fs.readdirSync(ROOT)) {
    const f = path.join(ROOT, d, 'index.html');
    if (!d.startsWith('be-') || !fs.existsSync(f)) continue;
    for (const m of fs.readFileSync(f, 'utf8').matchAll(/\ben:"([^"]+)"/g)) set.add(m[1]);
  }
  return [...set];
}

// nút "Chậm" đọc từng từ một: mỗi từ một file trong audio/words/ (dịch vụ Edge không nhận thẻ <break> để tạo khoảng nghỉ)
const WORD_RATE = '-20%';

// Đọc một đoạn, lấy cả mốc thời gian từng từ (Offset/Duration tính bằng 100ns) để cắt bớt khoảng lặng.
function synthRaw(tts, text, rate) {
  const { audioStream, metadataStream } = tts.toStream(text, { rate });
  const aud = [], meta = [];
  const done = s => new Promise(r => { if (!s) return r(); ['end', 'close', 'error'].forEach(ev => s.on(ev, r)) });
  audioStream.on('data', c => aud.push(c));
  if (metadataStream) metadataStream.on('data', c => meta.push(c.toString()));
  return Promise.all([done(audioStream), done(metadataStream)]).then(() => {
    const words = [];
    for (const m of meta) {
      try { for (const x of JSON.parse(m).Metadata || []) if (x.Type === 'WordBoundary') words.push({ off: x.Data.Offset / 1e7, dur: x.Data.Duration / 1e7 }) } catch (e) { }
    }
    return { buf: Buffer.concat(aud), words };
  });
}

// Tách file MP3 thành các khung (frame) để cắt theo thời gian mà không cần giải mã.
function mp3Frames(buf) {
  const BR1 = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320];
  const BR2 = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160];
  const SR = { 3: [44100, 48000, 32000], 2: [22050, 24000, 16000], 0: [11025, 12000, 8000] };
  const out = []; let i = 0;
  while (i + 4 <= buf.length) {
    if (buf[i] === 0xff && (buf[i + 1] & 0xe0) === 0xe0) {
      const ver = (buf[i + 1] >> 3) & 3, layer = (buf[i + 1] >> 1) & 3;
      const bri = buf[i + 2] >> 4, sri = (buf[i + 2] >> 2) & 3, pad = (buf[i + 2] >> 1) & 1;
      if (ver !== 1 && layer === 1 && bri > 0 && bri < 15 && sri < 3) {
        const br = (ver === 3 ? BR1 : BR2)[bri] * 1000, sr = SR[ver][sri];
        const len = Math.floor((ver === 3 ? 144 : 72) * br / sr) + pad;
        out.push({ pos: i, len, dur: (ver === 3 ? 1152 : 576) / sr });
        i += len; continue;
      }
    }
    i++;
  }
  return out;
}

// Giữ đoạn có tiếng: từ ngay trước từ đầu tiên tới 0,35 giây sau từ cuối cùng.
function trim({ buf, words }) {
  if (!words.length) return buf;
  const start = Math.max(0, words[0].off - 0.02);
  const last = words[words.length - 1], end = last.off + last.dur + 0.35;
  const keep = []; let t = 0;
  for (const f of mp3Frames(buf)) {
    if (t + f.dur > start && t < end) keep.push(buf.subarray(f.pos, f.pos + f.len));
    t += f.dur;
  }
  return keep.length ? Buffer.concat(keep) : buf;
}

async function synth(tts, text, rate = RATE) {
  return trim(await synthRaw(tts, text, rate));
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const tts = new MsEdgeTTS();
  await tts.setMetadata(VOICE, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3, { wordBoundaryEnabled: true });
  const list = ONE ? [ONE] : sentences();
  const files = [];
  for (const text of list) {
    const name = ONE ? `${VOICE}.mp3` : `${slug(text)}.mp3`;
    const buf = await synth(tts, text);
    if (!buf.length) throw new Error('Không nhận được âm thanh cho: ' + text);
    fs.writeFileSync(path.join(OUT, name), buf);
    files.push(name);
    console.log(`${name}  ${(buf.length / 1024).toFixed(1)} KB  "${text}"`);
  }
  if (!ONE) {
    const words = [...new Set(list.flatMap(t => t.split(' ').map(slug)).filter(Boolean))];
    fs.rmSync(path.join(OUT, 'words'), { recursive: true, force: true });
    fs.mkdirSync(path.join(OUT, 'words'), { recursive: true });
    for (const w of words) {
      // "c" (lớp C) đọc thành chữ cái; các từ khác đọc như viết
      const buf = await synth(tts, w === 'c' ? 'C.' : w, WORD_RATE);
      if (!buf.length) throw new Error('Không nhận được âm thanh cho từ: ' + w);
      fs.writeFileSync(path.join(OUT, 'words', w + '.mp3'), buf);
      files.push('words/' + w + '.mp3');
    }
    console.log(`words/: ${words.length} từ`);
  }
  tts.close();
  if (!ONE) {
    fs.writeFileSync(path.join(OUT, 'index.json'), JSON.stringify(files.sort(), null, 2) + '\n');
    console.log(`Đã ghi ${files.length} file và audio/index.json (giọng ${VOICE}, tốc độ ${RATE}).`);
  }
})().catch(e => { console.error(e); process.exit(1); });
