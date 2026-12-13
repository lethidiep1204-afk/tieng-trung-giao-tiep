/* =====================================================================
   App "Tiếng Trung giao tiếp – 每天说中文"
   Phần mã chạy app. Nội dung bài học nằm trong data.js (sửa ở đó).
   Tiến độ học lưu ngay trên điện thoại (localStorage), không gửi đi đâu.
   ===================================================================== */
'use strict';

/* ---------- Tiện ích ---------- */
const $ = s => document.querySelector(s);
const app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
function ngayStr(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
const homNay = () => ngayStr(new Date());
function congNgay(n) { const d = new Date(); d.setDate(d.getDate() + n); return ngayStr(d); }
let toastT;
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2400); }

/* ---------- Lưu tiến độ ---------- */
const LS = 'tieng-trung-giao-tiep-v1';
const MAC_DINH = () => ({ days: {}, cards: {}, streak: { last: '', count: 0 }, rate: 0.85, voice: '', showPy: true, key: '', model: '', modelDung: '', aiMode: 'vai', chatHD: [], ranhTay: false, best: {}, chat: [], canh: 'homnay', noi: {}, ten: 'Chào chồng yêu!', phim: [] });
let S = (() => { try { return Object.assign(MAC_DINH(), JSON.parse(localStorage.getItem(LS) || '{}')); } catch (e) { return MAC_DINH(); } })();
function save() { try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) { } }

/* ---------- Lộ trình: mỗi bài 3 ngày ---------- */
const PHAN = [
  { ma: 'tu', ten: 'Từ vựng', viec: 'Nghe và đọc theo từ mới, sau đó ôn bằng Thẻ từ.' },
  { ma: 'cau', ten: 'Mẫu câu & luyện nói', viec: 'Nghe mẫu câu, bấm 🎤 nói theo từng câu cho đến khi được điểm xanh.' },
  { ma: 'hoi', ten: 'Hội thoại & ôn tập', viec: 'Nghe cả đoạn hội thoại, đóng vai nói theo, rồi làm bài Ôn nhanh.' }
];
const TONG_NGAY = BAI_HOC.length * 3;
const ngayInfo = n => ({ bai: BAI_HOC[Math.ceil(n / 3) - 1], phan: PHAN[(n - 1) % 3] });
const ngayCuaTab = (id, tab) => (id - 1) * 3 + ({ tu: 1, cau: 2, noi: 2, hoi: 3, on: 3 }[tab] || 1);
const ngayTiep = () => { for (let n = 1; n <= TONG_NGAY; n++) if (!S.days[n]) return n; return null; };
const soNgayXong = () => Object.keys(S.days).length;
const baiTienDo = id => [1, 2, 3].map(k => !!S.days[(id - 1) * 3 + k]);
const streakHienTai = () => (S.streak.last === homNay() || S.streak.last === congNgay(-1)) ? S.streak.count : 0;
const TU_MAP = {}; BAI_HOC.forEach(b => b.tu.forEach(w => { if (!TU_MAP[w[0]]) TU_MAP[w[0]] = { w, bai: b.id }; }));
const HSK_CAP = (typeof HSK === 'object' && HSK) ? HSK : {};
Object.keys(HSK_CAP).forEach(L => HSK_CAP[L].forEach(w => { if (!TU_MAP[w[0]]) TU_MAP[w[0]] = { w, hsk: +L }; }));
const capCua = zh => { for (const L of Object.keys(HSK_CAP)) if (HSK_CAP[L].some(w => w[0] === zh)) return +L; return 0; };
/* 90 ngày học hết HSK 1–3: chia đều từ HSK cho từng ngày */
const HSK_LO_TRINH = [...(HSK_CAP[1] || []), ...(HSK_CAP[2] || []), ...(HSK_CAP[3] || [])];
function tuHskNgay(n) { const L = HSK_LO_TRINH.length; return HSK_LO_TRINH.slice(Math.floor((n - 1) * L / TONG_NGAY), Math.floor(n * L / TONG_NGAY)); }

/* ---------- Ảnh cổ phong theo chương ---------- */
const CANH_ANH = ['ho-sen', 'truc-xanh', 'thu-truong-thanh', 'trang-giang-nam'];
const chuongCua = bai => CHUONG.find(c => c.id === bai.chuong) || CHUONG[0];
const anhBai = bai => chuongCua(bai).anh || CANH_ANH[(bai.id - 1) % 4];
const anhChuong = c => c.anh || CANH_ANH[(BAI_HOC.find(b => b.chuong === c.id)?.id - 1 || 0) % 4];
function tranh(anh, cls = '') {
  return `<picture class="${cls}"><source media="(min-width:700px)" srcset="img/${anh}-ngang.webp"><img src="img/${anh}-doc.webp" alt="" loading="lazy"></picture>`;
}
const tranhNgang = (anh, cls = '') => `<img class="${cls}" src="img/${anh}-ngang.webp" alt="" loading="lazy">`;
function biaMuc(key, tieuDe, zh, phu = '') {
  return `<div class="bai-bia muc">${tranhNgang(ANH_MUC[key] || CANH_ANH[0])}<div class="bb-chu"><div class="bb-zh">${zh}</div><h1>${tieuDe}</h1>${phu ? `<span class="muted">${phu}</span>` : ''}</div></div>`;
}
function datNen(anh) {
  const el = document.getElementById('nen'); if (!el) return;
  if (!anh) { el.style.backgroundImage = ''; el.classList.remove('co'); return; }
  el.style.setProperty('--nen-doc', `url("img/${anh}-doc.webp")`); el.style.setProperty('--nen-ngang', `url("img/${anh}-ngang.webp")`); el.classList.add('co');
}
const loiChao = () => esc(S.ten || 'Chào anh!');

function themTu(ds) { ds.forEach(w => { if (!S.cards[w[0]]) S.cards[w[0]] = { b: 0, due: homNay() }; }); }
function themThe(bai) { themTu(bai.tu); }
function hoanThanhNgay(n) {
  if (S.days[n]) return;
  S.days[n] = homNay();
  const t = homNay();
  if (S.streak.last !== t) { S.streak.count = (S.streak.last === congNgay(-1)) ? S.streak.count + 1 : 1; S.streak.last = t; }
  themThe(ngayInfo(n).bai); themTu(tuHskNgay(n));
  save(); capNhatStreak();
  toast(n === TONG_NGAY ? `Hoàn thành cả lộ trình ${TONG_NGAY} ngày! 太棒了！🎉` : `Xong ngày ${n}! 加油！💪`);
}
function capNhatStreak() { $('#streak').textContent = '🔥 ' + streakHienTai(); }

/* ---------- Đọc tiếng Trung (giọng máy) ---------- */
let giong = [];
function napGiong() { if (!('speechSynthesis' in window)) return; giong = speechSynthesis.getVoices().filter(v => /^(zh|cmn)/i.test(v.lang)); }
if ('speechSynthesis' in window) { napGiong(); speechSynthesis.onvoiceschanged = napGiong; }
function chonGiong(i = 0) {
  const uuTien = giong.filter(v => /CN|Hans|cmn/i.test(v.lang));
  const ds = uuTien.length ? uuTien : giong;
  if (i === 0 && S.voice) { const v = giong.find(v => v.name === S.voice); if (v) return v; }
  return ds[i % (ds.length || 1)];
}
function taoLoi(text, opt = {}) {
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'zh-CN'; u.rate = opt.rate || S.rate;
  const v = chonGiong(opt.giong || 0); if (v) u.voice = v;
  return u;
}
function doc(text, opt) {
  if (!('speechSynthesis' in window)) { toast('Máy này chưa hỗ trợ đọc thành tiếng'); return; }
  speechSynthesis.cancel();
  if (!giong.length) napGiong();
  speechSynthesis.speak(taoLoi(text, opt));
}

/* ---------- Nghe giọng nói & chấm điểm ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function nghe(lang = 'zh-CN') {
  return new Promise((res, rej) => {
    if (!SR) return rej('unsupported');
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    const r = new SR(); r.lang = lang; r.interimResults = false; r.maxAlternatives = 5; r.continuous = false;
    let xong = false;
    r.onresult = e => { xong = true; res([...e.results[0]].map(a => a.transcript)); };
    r.onerror = e => { if (!xong) { xong = true; rej(e.error); } };
    r.onend = () => { if (!xong) { xong = true; rej('no-speech'); } };
    try { r.start(); } catch (e) { rej('busy'); }
  });
}
function soDoc(n) {
  const d = '零一二三四五六七八九', u = ['', '十', '百', '千', '万'];
  if (n < 10) return d[n];
  const s = String(n); let r = '', zero = false;
  for (let i = 0; i < s.length; i++) {
    const x = +s[i], p = s.length - 1 - i;
    if (x === 0) { zero = true; continue; }
    if (zero && r) r += '零'; zero = false; r += d[x] + u[p];
  }
  return r.startsWith('一十') ? r.slice(1) : r;
}
function soSangChu(t) {
  return t.replace(/\d+/g, m => (m.length >= 5 || m[0] === '0') ? [...m].map(c => '零一二三四五六七八九'[+c]).join('') : soDoc(+m));
}
const chuan = t => soSangChu(t).replace(/两/g, '二').replace(/幺/g, '一').replace(/[^㐀-鿿]/g, '');
function lcs(a, b) {
  const m = a.length, n = b.length, dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
  const hit = new Set(); let i = m, j = n;
  while (i && j) { if (a[i - 1] === b[j - 1]) { hit.add(i - 1); i--; j--; } else if (dp[i - 1][j] >= dp[i][j - 1]) i--; else j--; }
  return { len: dp[m][n], hit };
}
function chamDiem(target, alts) {
  const t = chuan(target); let best = { diem: 0, hit: new Set(), said: alts[0] || '' };
  for (const a of alts) {
    const s = chuan(a); if (!s) continue;
    const r = lcs(t, s); const diem = Math.round(200 * r.len / (t.length + s.length));
    if (diem > best.diem) best = { diem, hit: r.hit, said: a };
  }
  return best;
}
function ketQuaHTML(target, alts) {
  const k = chamDiem(target, alts);
  let idx = 0;
  const chars = [...target].map(c => {
    if (!/[㐀-鿿]/.test(c)) return esc(c);
    const cls = k.hit.has(idx++) ? 'ok' : 'sai'; return `<span class="${cls}">${esc(c)}</span>`;
  }).join('');
  const [cls, loi] = k.diem >= 85 ? ['tot', 'Tuyệt vời! 很好！👏'] : k.diem >= 60 ? ['kha', 'Khá tốt, nói lại cho rõ những chữ màu đỏ nhé.'] : ['yeu', 'Chưa đúng lắm. Bấm 🔊 nghe lại rồi thử lần nữa.'];
  S.noi[target] = Math.max(S.noi[target] || 0, k.diem); save();
  return `<div class="diem ${cls}">${k.diem} điểm – ${loi}</div><div class="chars">${chars}</div><div class="muted">Máy nghe được: <span class="zh">${esc(k.said || '…')}</span></div>`;
}
function loiMic(err) {
  const m = {
    'unsupported': 'Trình duyệt này chưa nghe được giọng nói. Hãy mở app bằng <b>Chrome</b> (Android) hoặc <b>Safari</b> (iPhone).',
    'not-allowed': 'Chưa cho phép dùng micro. Bấm biểu tượng ổ khóa cạnh địa chỉ web → cho phép Micro, rồi thử lại.',
    'service-not-allowed': 'Máy chưa cho phép nhận giọng nói. Hãy bật Đọc chính tả / Google Voice trong cài đặt điện thoại.',
    'no-speech': 'Chưa nghe thấy gì. Bấm 🎤 rồi nói to, rõ ngay sau đó nhé.',
    'network': 'Cần có mạng Internet để máy nhận giọng nói.',
    'audio-capture': 'Không tìm thấy micro.'
  };
  return `<span class="yeu">${m[err] || 'Có lỗi khi nghe (' + esc(err) + '). Thử lại nhé.'}</span>`;
}
async function thuNoi(btn) {
  const wrap = btn.closest('[data-wrap]'); const kq = wrap.querySelector('.kq'); const target = btn.dataset.mic;
  kq.hidden = false;
  if (!SR) { kq.innerHTML = loiMic('unsupported'); return; }
  btn.classList.add('on'); kq.innerHTML = '<span class="muted">🎧 Đang nghe… hãy nói câu trên</span>';
  try { const alts = await nghe(); kq.innerHTML = ketQuaHTML(target, alts); }
  catch (e) { kq.innerHTML = loiMic(e); }
  btn.classList.remove('on');
}

/* Bấm 🔊 / 🎤 ở bất kỳ đâu */
document.addEventListener('click', e => {
  const s = e.target.closest('[data-say]'); if (s) { doc(s.dataset.say, s.dataset.cham ? { rate: Math.max(0.45, S.rate * 0.65) } : undefined); return; }
  const m = e.target.closest('[data-mic]'); if (m) { thuNoi(m); }
});

/* ---------- Mẫu hiển thị ---------- */
function itemHTML([zh, py, vi], opt = {}) {
  return `<div class="item-wrap" data-wrap><div class="item ${opt.cau ? 'cau' : ''}">
    <button class="say" data-say="${esc(zh)}" aria-label="Nghe">🔊</button>
    <div class="txt"><div class="zh">${esc(zh)}</div>${S.showPy ? `<div class="py">${esc(py)}</div>` : ''}<div class="vi">${esc(vi)}</div></div>
    ${opt.mic ? `<button class="mic" data-mic="${esc(zh)}" aria-label="Luyện nói">🎤</button>` : ''}
  </div><div class="kq" hidden></div></div>`;
}
function doneBox(n) {
  const { phan } = ngayInfo(n);
  return S.days[n]
    ? `<div class="done-box da"><span>✅ Đã xong <b>ngày ${n}</b> – ${phan.ten}</span></div>`
    : `<div class="done-box"><span>Học xong phần này?<br><small class="muted">Ngày ${n}/${TONG_NGAY} · ${phan.ten}</small></span><button class="btn xanh nho" data-done="${n}">✓ Xong ngày ${n}</button></div>`;
}
document.addEventListener('click', e => {
  const d = e.target.closest('[data-done]'); if (!d) return;
  hoanThanhNgay(+d.dataset.done); route();
});

/* ---------- Điều hướng ---------- */
function route() {
  const [p, a, b] = location.hash.replace(/^#\/?/, '').split('/');
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  clearInterval(phimTimer); if (typeof dungPhimTH === 'function') dungPhimTH();
  document.querySelectorAll('[data-nav]').forEach(x => x.classList.toggle('on', x.dataset.nav === (['bai', 'pinyin'].includes(p) ? '' : p === 'phim' ? 'choi' : (p || ''))));
  const baiR = p === 'bai' ? BAI_HOC.find(x => x.id === +a) : null;
  datNen(baiR ? anhBai(baiR) : p === 'hsk' ? ANH_MUC['hsk' + (+a || 1)] : (p && ANH_MUC[p]) || '');
  if (p === 'bai') viewBai(+a || 1, b || 'tu');
  else if (p === 'hsk') viewHSK(a, b);
  else if (p === 'phim') (a === 'th' ? viewPhimTH(b) : viewPhim(a));
  else if (p === 'the') viewThe();
  else if (p === 'choi') viewChoi(a);
  else if (p === 'ai') viewAI();
  else if (p === 'caidat') viewCaiDat();
  else if (p === 'pinyin') viewPinyin();
  else viewHome();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);

/* =====================================================================
   TRANG CHỦ – LỘ TRÌNH
   ===================================================================== */
function viewHome() {
  const xong = soNgayXong(), n = ngayTiep(), pt = Math.round(xong * 100 / TONG_NGAY);
  const dueCount = Object.values(S.cards).filter(c => c.due <= homNay()).length;
  let today = '';
  if (n) {
    const { bai, phan } = ngayInfo(n);
    const hocHomNay = Object.values(S.days).includes(homNay());
    today = `<div class="card today">
      <div class="ngay">${hocHomNay ? 'Học thêm nếu còn sức' : 'Bài hôm nay'} · Ngày ${n}/${TONG_NGAY}</div>
      <h2 style="margin:4px 0"><span class="zh" style="color:var(--do)">${esc(bai.tenZh)}</span> ${esc(bai.ten)}</h2>
      <div class="muted">Phần: <b>${phan.ten}</b> — ${phan.viec}</div>
      <a class="hsk-ngay" href="#/hsk/ngay/${n}">📚 Từ HSK hôm nay: <b>${tuHskNgay(n).length} từ</b> <span class="zh">${tuHskNgay(n).slice(0, 4).map(w => esc(w[0])).join('、')}…</span> ›</a>
      <div class="row-btn" style="margin-top:12px">
        <a class="btn" href="#/bai/${bai.id}/${phan.ma}">▶ Bắt đầu học</a>
        ${dueCount ? `<a class="btn vien" href="#/the">🃏 Ôn ${dueCount} thẻ</a>` : ''}
      </div></div>`;
  } else {
    today = `<div class="card today"><h2>🎉 Đã xong lộ trình ${TONG_NGAY} ngày!</h2><p class="muted">Tiếp tục ôn thẻ từ, chơi trò chơi và luyện hội thoại với trợ lý AI mỗi ngày để giữ phản xạ.</p><a class="btn" href="#/ai">💬 Luyện với AI</a></div>`;
  }
  const chuong = CHUONG.map(c => {
    const ds = BAI_HOC.filter(b => b.chuong === c.id).map(b => {
      const t = baiTienDo(b.id);
      return `<a class="bai" href="#/bai/${b.id}/tu"><span class="zhbig">${esc(b.tenZh)}</span>
        <span class="ten">Bài ${b.id}. ${esc(b.ten)}<small>${esc(b.hsk)} · ${b.tu.length} từ · ${b.cau.length} mẫu câu</small></span>
        <span class="dots">${t.map(x => `<i class="${x ? 'ok' : ''}"></i>`).join('')}</span></a>`;
    }).join('');
    return `<div class="chuong-bia">${tranhNgang(anhChuong(c))}<div class="cb-chu"><span class="so">${c.id}</span><span><b>${esc(c.ten)}</b><span class="zh">${esc(c.zh)}</span></span></div></div>${ds}`;
  }).join('');
  const baiHT = n ? ngayInfo(n).bai : BAI_HOC[BAI_HOC.length - 1];
  const anh = anhBai(baiHT);
  app.innerHTML = `
    <section class="bia">
      ${tranh(anh, 'bia-anh')}
      <div class="bia-chu">
        <div class="chao">${loiChao()} <span class="zh">加油！</span></div>
        <div class="bia-zh">每天说中文</div>
        <h2>Lộ trình ${TONG_NGAY} ngày · <span style="white-space:nowrap">HSK 1–3</span></h2>
        <div class="muted">Mỗi ngày 15–20 phút · giao tiếp, công việc, du lịch, HSK</div>
        <div class="progress"><i style="width:${pt}%"></i></div>
        <div class="muted">Đã học <b>${xong}/${TONG_NGAY}</b> ngày · chuỗi <b>${streakHienTai()}</b> ngày liên tiếp</div>
      </div>
      <span class="bia-canh">${esc(chuongCua(baiHT).canh)}</span>
    </section>
    ${today}
    <a class="bai" href="#/hsk" style="border-color:var(--vang)"><span class="zhbig">词汇</span><span class="ten">Kho từ HSK 1–5<small>${Object.values(HSK_CAP).reduce((a, v) => a + v.length, 0)} từ · lộ trình học HSK 1–3, HSK 4–5 mở rộng</small></span><span>›</span></a>
    <a class="bai" href="#/phim" style="border-color:var(--vang)"><span class="zhbig">配音</span><span class="ten">🎬 Lồng tiếng phim<small>12 phim tình huống đời sống + phim YouTube · đóng vai, chấm điểm</small></span><span>›</span></a>
    <a class="bai" href="#/pinyin" style="border-color:var(--vang)"><span class="zhbig">拼音</span><span class="ten">Ôn pinyin & 4 thanh điệu<small>Nên xem trước khi bắt đầu – có so sánh với dấu tiếng Việt</small></span><span>›</span></a>
    ${chuong}
    <p class="muted" style="text-align:center;margin-top:20px">Mỗi bài có 3 ngày: ● Từ vựng ● Mẫu câu ● Hội thoại · mỗi ngày thêm 7–8 từ HSK</p>`;
}

/* =====================================================================
   BÀI HỌC
   ===================================================================== */
function viewBai(id, tab) {
  const bai = BAI_HOC.find(b => b.id === id); if (!bai) { location.hash = '#/'; return; }
  const tabs = [['tu', '📖 Từ vựng'], ['cau', '💬 Mẫu câu'], ['hoi', '👥 Hội thoại'], ['noi', '🎤 Luyện nói'], ['on', '✏️ Ôn nhanh']];
  const head = `<a class="back" href="#/">‹ Lộ trình</a>
    <div class="bai-bia">${tranhNgang(anhBai(bai))}<div class="bb-chu"><div class="bb-zh">${esc(bai.tenZh)}</div><h1>Bài ${bai.id}. ${esc(bai.ten)}</h1><span class="badge">${esc(bai.hsk)}</span> <span class="muted">· ${esc(chuongCua(bai).ten)}</span></div></div>
    <div class="tabs">${tabs.map(([k, t]) => `<a href="#/bai/${id}/${k}" class="${k === tab ? 'on' : ''}">${t}</a>`).join('')}</div>`;
  let body = '';
  const n = ngayCuaTab(id, tab);
  if (tab === 'tu') {
    body = `<p class="muted">Bấm 🔊 để nghe, đọc to theo 2–3 lần. Bấm vào ô 🐢 để nghe chậm.</p>
      <div class="row-btn" style="margin-bottom:10px"><button class="btn vang nho" id="docHet">🔊 Nghe tất cả</button><button class="btn vien nho" data-say="${esc(bai.tu.map(w => w[0]).join('，'))}" data-cham="1">🐢 Nghe chậm tất cả</button></div>
      ${bai.tu.map(w => itemHTML(w, { mic: true })).join('')}
      <div class="meo"><b>💡 Mẹo:</b> ${esc(bai.meo)}</div>
      <a class="btn vien full" href="#/the">🃏 Ôn từ bằng thẻ</a>${doneBox(n)}`;
  } else if (tab === 'cau') {
    body = `<p class="muted">Nghe mẫu 🔊 rồi bấm 🎤 nói theo – app sẽ chấm điểm từng chữ.</p>
      ${bai.cau.map(c => itemHTML(c, { mic: true, cau: true })).join('')}
      <div class="meo"><b>💡 Mẹo:</b> ${esc(bai.meo)}</div>${doneBox(n)}`;
  } else if (tab === 'hoi') {
    const vai = [...new Set(bai.hoiThoai.map(h => h[0]))];
    body = `<p class="muted">Nghe cả đoạn, sau đó tự đóng vai một người và bấm 🎤 ở lời của mình.</p>
      <div class="row-btn" style="margin-bottom:12px"><button class="btn vang nho" id="phatHT">▶ Nghe cả đoạn</button><button class="btn vien nho" id="phatHTcham">🐢 Nghe chậm</button></div>
      <div class="dialog">${bai.hoiThoai.map(([ai, zh, py, vi], i) => `
        <div class="bubble ${vai.indexOf(ai) % 2 ? 'r' : ''}" data-wrap data-line="${i}">
          <div class="who">${esc(ai)}</div><div class="zh">${esc(zh)}</div>${S.showPy ? `<div class="py">${esc(py)}</div>` : ''}<div class="vi">${esc(vi)}</div>
          <div class="acts"><button class="say" data-say="${esc(zh)}">🔊</button><button class="mic" data-mic="${esc(zh)}">🎤</button></div>
          <div class="kq" hidden style="margin:8px -12px -10px;border-radius:0 0 16px 16px"></div>
        </div>`).join('')}</div>${doneBox(n)}`;
  } else if (tab === 'noi') {
    body = `<div id="practice"></div>${doneBox(n)}`;
  } else if (tab === 'on') {
    body = `<div id="quiz"></div>${doneBox(n)}`;
  }
  app.innerHTML = head + body;

  if (tab === 'tu') $('#docHet').onclick = () => { speechSynthesis.cancel(); bai.tu.forEach(w => speechSynthesis.speak(taoLoi(w[0]))); };
  if (tab === 'hoi') {
    const phat = rate => {
      speechSynthesis.cancel();
      const vai = [...new Set(bai.hoiThoai.map(h => h[0]))];
      bai.hoiThoai.forEach(([ai, zh], i) => {
        const u = taoLoi(zh, { rate, giong: vai.indexOf(ai) });
        u.onstart = () => { document.querySelectorAll('.bubble').forEach(b => b.classList.toggle('playing', +b.dataset.line === i)); };
        u.onend = () => { if (i === bai.hoiThoai.length - 1) document.querySelectorAll('.bubble').forEach(b => b.classList.remove('playing')); };
        speechSynthesis.speak(u);
      });
    };
    $('#phatHT').onclick = () => phat();
    $('#phatHTcham').onclick = () => phat(Math.max(0.45, S.rate * 0.65));
  }
  if (tab === 'noi') luyenNoi($('#practice'), [...bai.cau, ...bai.hoiThoai.map(h => [h[1], h[2], h[3]])]);
  if (tab === 'on') choiTracNghiem($('#quiz'), poolTuBai([bai]), { soCau: 8, kieu: 'tron', tenBest: 'bai' + id, sauKhi: () => viewBai(id, 'on') });
}

/* Luyện nói lần lượt từng câu */
function luyenNoi(box, ds) {
  let i = 0;
  const ve = () => {
    const [zh, py, vi] = ds[i]; const da = S.noi[zh];
    box.innerHTML = `<div class="card practice" data-wrap>
      <div class="step">Câu ${i + 1}/${ds.length} ${da ? `· điểm cao nhất: ${da}` : ''}</div>
      <div class="zh">${esc(zh)}</div>${S.showPy ? `<div class="py">${esc(py)}</div>` : ''}<div class="vi">${esc(vi)}</div>
      <div class="row-btn" style="justify-content:center;margin-top:12px"><button class="btn vang nho" data-say="${esc(zh)}">🔊 Nghe mẫu</button><button class="btn vien nho" data-say="${esc(zh)}" data-cham="1">🐢 Nghe chậm</button></div>
      <button class="big-mic mic" data-mic="${esc(zh)}" aria-label="Bấm để nói">🎤</button>
      <div class="muted">Bấm micro rồi nói câu trên</div>
      <div class="kq" hidden></div>
      <div class="row-btn" style="justify-content:space-between;margin-top:14px">
        <button class="btn vien nho" id="truoc" ${i === 0 ? 'disabled' : ''}>‹ Câu trước</button>
        <button class="btn nho" id="sau">${i === ds.length - 1 ? 'Làm lại từ đầu ↺' : 'Câu sau ›'}</button>
      </div></div>`;
    $('#truoc').onclick = () => { i--; ve(); };
    $('#sau').onclick = () => { i = (i + 1) % ds.length; ve(); };
  };
  ve();
}

/* =====================================================================
   THẺ TỪ (lặp lại ngắt quãng)
   ===================================================================== */
const KHOANG = [0, 1, 2, 4, 7, 15]; // số ngày chờ ôn lại theo mức nhớ
function viewThe() {
  const all = Object.entries(S.cards).filter(([k]) => TU_MAP[k]);
  if (!all.length) {
    app.innerHTML = biaMuc('the', 'Thẻ từ', '词卡', 'Ôn đúng lúc sắp quên') + `<div class="card"><p>Chưa có thẻ nào. Thẻ từ được thêm tự động mỗi khi anh hoàn thành một ngày học.</p>
      <button class="btn" id="them1">Thêm ngay các từ của Bài 1</button></div>`;
    $('#them1').onclick = () => { themThe(BAI_HOC[0]); save(); viewThe(); };
    return;
  }
  const due = all.filter(([, c]) => c.due <= homNay()).map(([k]) => k);
  const thuoc = all.filter(([, c]) => c.b >= 3).length;
  let hang = shuffle(due).slice(0, 20), daLat = false, lanSai = new Set(), xong = 0;
  const thongKe = `<div class="stats"><div><b>${all.length}</b><span>Tổng số thẻ</span></div><div><b>${due.length}</b><span>Cần ôn hôm nay</span></div><div><b>${thuoc}</b><span>Đã thuộc</span></div></div>`;
  const ve = () => {
    if (!hang.length) {
      app.innerHTML = biaMuc('the', 'Thẻ từ', '词卡', 'Ôn đúng lúc sắp quên') + `${thongKe}<div class="card end"><div style="font-size:46px">🏮</div><h2>${xong ? 'Ôn xong rồi!' : 'Hôm nay không có thẻ cần ôn'}</h2>
        <p class="muted">${xong ? `Anh đã ôn ${xong} thẻ. ` : ''}Thẻ sẽ tự quay lại đúng lúc sắp quên.</p>
        <div class="row-btn" style="justify-content:center"><button class="btn vien" id="onThem">Ôn thêm 10 thẻ ngẫu nhiên</button><a class="btn" href="#/choi">🎲 Chơi trò chơi</a></div></div>`;
      $('#onThem').onclick = () => { hang = pick(all.map(([k]) => k), 10); ve(); };
      return;
    }
    const k = hang[0], [zh, py, vi] = TU_MAP[k].w;
    app.innerHTML = biaMuc('the', 'Thẻ từ', '词卡', `Còn ${hang.length} thẻ cần ôn`) + `${thongKe}
      <div class="flash"><div class="face" id="mat">
        <div class="zh">${esc(zh)}</div>
        ${daLat ? `<div class="py">${esc(py)}</div><div class="vi">${esc(vi)}</div><div class="muted" style="margin-top:6px">Bài ${TU_MAP[k].bai}</div>` : `<div class="muted" style="margin-top:10px">Đọc thử, đoán nghĩa rồi bấm «Lật thẻ»</div>`}
      </div></div>
      ${daLat ? `<div class="row-btn"><button class="btn vien" data-say="${esc(zh)}" style="flex:none">🔊</button><button class="btn" id="chua" style="flex:1">😕 Chưa nhớ</button><button class="btn xanh" id="nho" style="flex:1">😀 Nhớ rồi</button></div>`
        : `<button class="btn vang full" id="lat">🔄 Lật thẻ</button>`}`;
    if (!daLat) { $('#lat').onclick = () => { daLat = true; ve(); doc(zh); }; $('#mat').onclick = () => $('#lat').click(); }
    else {
      $('#chua').onclick = () => { const c = S.cards[k]; c.b = 0; c.due = homNay(); save(); lanSai.add(k); hang.push(hang.shift()); daLat = false; ve(); };
      $('#nho').onclick = () => {
        const c = S.cards[k]; if (!lanSai.has(k)) c.b = Math.min(c.b + 1, KHOANG.length - 1);
        c.due = congNgay(Math.max(1, KHOANG[c.b])); save(); hang.shift(); xong++; daLat = false; ve();
      };
    }
  };
  ve();
}

/* =====================================================================
   TRÒ CHƠI
   ===================================================================== */
const TRO_CHOI = [
  { ma: 'nghia', ic: '🀄', ten: 'Đoán nghĩa', mo: 'Nhìn chữ Hán, chọn nghĩa tiếng Việt' },
  { ma: 'nghe', ic: '👂', ten: 'Nghe và chọn', mo: 'Nghe máy đọc, chọn đúng câu/từ' },
  { ma: 'viet', ic: '🔁', ten: 'Việt → Trung', mo: 'Đọc tiếng Việt, chọn cách nói tiếng Trung' },
  { ma: 'ghep', ic: '🧩', ten: 'Ghép cặp', mo: 'Ghép 5 từ với nghĩa nhanh nhất' },
  { ma: 'xep', ic: '🧱', ten: 'Sắp xếp câu', mo: 'Xếp các chữ thành câu đúng' }
];
let phamVi = 'hoc';
function poolTuBai(ds) {
  const p = [];
  ds.forEach(b => { b.tu.forEach(w => p.push({ zh: w[0], py: w[1], vi: w[2], loai: 'tu' })); b.cau.forEach(c => p.push({ zh: c[0], py: c[1], vi: c[2], loai: 'cau' })); });
  return p;
}
const tenPhamVi = () => phamVi.startsWith('hsk') ? 'Từ vựng HSK ' + phamVi.slice(3) : phamVi === 'all' ? 'Tất cả bài học' : phamVi.startsWith('b') ? 'Bài ' + phamVi.slice(1) : 'Các bài đã học';
function poolHSK(L) { return (HSK_CAP[L] || []).map(w => ({ zh: w[0], py: w[1], vi: w[2], loai: 'tu' })); }
function poolTheoPhamVi() { return phamVi.startsWith('hsk') ? poolHSK(+phamVi.slice(3)) : poolTuBai(baiTheoPhamVi()); }
function baiTheoPhamVi() {
  if (phamVi === 'all') return BAI_HOC;
  if (phamVi.startsWith('b')) return BAI_HOC.filter(b => b.id === +phamVi.slice(1));
  const da = BAI_HOC.filter(b => baiTienDo(b.id).some(Boolean));
  return da.length >= 1 ? da : BAI_HOC.slice(0, 2);
}
function viewChoi(ma) {
  const g = TRO_CHOI.find(t => t.ma === ma);
  if (!g) {
    const opts = `<option value="hoc">Các bài đã học</option><option value="all">Tất cả ${BAI_HOC.length} bài</option>` + Object.keys(HSK_CAP).map(L => `<option value="hsk${L}">Từ vựng HSK ${L} (${HSK_CAP[L].length} từ)</option>`).join('') + BAI_HOC.map(b => `<option value="b${b.id}">Bài ${b.id}. ${esc(b.ten)}</option>`).join('');
    app.innerHTML = biaMuc('choi', 'Trò chơi ôn tập', '游戏', 'Vừa chơi vừa nhớ từ') + `
      <label class="lb" for="pv">Lấy từ và câu trong:</label><select id="pv">${opts}</select>
      <p class="muted" id="pvInfo"></p>
      <a class="phim-the" href="#/phim"><span class="ic">🎬</span><span><b>Lồng tiếng phim</b><small>12 phim tình huống đời sống có giọng tự nhiên, thêm phim YouTube; anh đóng vai và nói thay lời</small></span><span>›</span></a>
    <div class="games">${TRO_CHOI.map(t => `<a class="game-tile" href="#/choi/${t.ma}"><span class="ic">${t.ic}</span><b>${t.ten}</b><small>${t.mo}</small>${S.best[t.ma] != null ? `<span class="best">Kỷ lục: ${S.best[t.ma]}</span>` : ''}</a>`).join('')}</div>`;
    const pv = $('#pv'); pv.value = phamVi;
    const info = () => { const p = poolTheoPhamVi(); $('#pvInfo').textContent = `${p.length} từ và câu sẽ xuất hiện trong trò chơi.`; };
    pv.onchange = () => { phamVi = pv.value; info(); }; info();
    return;
  }
  app.innerHTML = `<a class="back" href="#/choi">‹ Trò chơi</a>` + biaMuc('choi', g.ic + ' ' + g.ten, '游戏', tenPhamVi()) + `<div id="game"></div>`;
  const pool = poolTheoPhamVi(), box = $('#game'), lai = () => viewChoi(ma);
  if (ma === 'ghep') choiGhep(box, pool, lai);
  else if (ma === 'xep') choiXep(box, pool, lai);
  else choiTracNghiem(box, pool, { kieu: ma, soCau: 10, tenBest: ma, sauKhi: lai });
}

function ketThuc(box, diem, tong, tenBest, lai, donVi = 'câu đúng') {
  const cu = S.best[tenBest]; const moi = cu == null || diem > cu;
  if (moi) { S.best[tenBest] = diem; save(); }
  box.innerHTML = `<div class="card end"><div style="font-size:44px">${diem / tong >= .8 ? '🏆' : diem / tong >= .5 ? '👍' : '💪'}</div>
    <div class="score">${diem}/${tong}</div><div class="muted">${donVi}${moi && cu != null ? ' · Kỷ lục mới!' : ''}</div>
    <p>${diem / tong >= .8 ? '太棒了！Rất giỏi!' : diem / tong >= .5 ? '不错！Khá lắm, cố thêm chút nữa!' : '加油！Ôn lại bài rồi chơi lại nhé!'}</p>
    <div class="row-btn" style="justify-content:center"><button class="btn" id="lai">↺ Chơi lại</button><a class="btn vien" href="#/choi">Trò khác</a></div></div>`;
  $('#lai').onclick = lai;
}

/* Trắc nghiệm: nghia | nghe | viet | tron */
function choiTracNghiem(box, pool, { kieu, soCau, tenBest, sauKhi }) {
  if (pool.length < 4) { box.innerHTML = '<p class="muted">Chưa đủ từ để chơi.</p>'; return; }
  const cauHoi = pick(pool, Math.min(soCau, pool.length));
  let i = 0, dung = 0;
  const ve = () => {
    if (i >= cauHoi.length) return ketThuc(box, dung, cauHoi.length, tenBest, sauKhi);
    const q = cauHoi[i];
    const k = kieu === 'tron' ? ['nghia', 'nghe', 'viet'][i % 3] : kieu;
    const cung = pool.filter(p => p.loai === q.loai && p.zh !== q.zh && p.vi !== q.vi);
    const nhieu = pick(cung.length >= 3 ? cung : pool.filter(p => p.zh !== q.zh), 3);
    const opts = shuffle([q, ...nhieu]);
    const hienZh = k !== 'nghia';
    const prompt = k === 'nghia' ? `<div class="zh">${esc(q.zh)}</div>${S.showPy ? `<div class="py">${esc(q.py)}</div>` : ''}<div class="muted">nghĩa là gì?</div>`
      : k === 'nghe' ? `<button class="big-mic" style="margin:0 auto;background:var(--vang);color:var(--do-dam)" data-say="${esc(q.zh)}">🔊</button><div class="muted" style="margin-top:8px">Nghe và chọn câu đúng · <button class="btn vien nho" style="min-height:30px;padding:2px 10px" data-say="${esc(q.zh)}" data-cham="1">🐢 nghe chậm</button></div>`
        : `<div class="vi">«${esc(q.vi)}»</div><div class="muted">nói tiếng Trung thế nào?</div>`;
    box.innerHTML = `<div class="q-head"><span>Câu ${i + 1}/${cauHoi.length}</span><span>✅ ${dung}</span></div>
      <div class="card q-prompt">${prompt}</div>
      <div class="opts">${opts.map((o, j) => `<button class="opt" data-j="${j}">${hienZh ? `<span class="zh">${esc(o.zh)}</span>${S.showPy && k === 'viet' ? `<br><small class="muted">${esc(o.py)}</small>` : ''}` : esc(o.vi)}</button>`).join('')}</div>`;
    if (k === 'nghe') setTimeout(() => doc(q.zh), 250);
    box.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      const o = opts[+b.dataset.j]; const ok = o === q;
      box.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (opts[+x.dataset.j] === q) x.classList.add('dung'); });
      if (ok) dung++; else b.classList.add('sai');
      if (k !== 'nghe') doc(q.zh);
      const giai = document.createElement('div'); giai.className = 'meo';
      giai.innerHTML = `<span class="zh" style="font-size:18px">${esc(q.zh)}</span> · ${esc(q.py)} · ${esc(q.vi)}`;
      box.appendChild(giai);
      setTimeout(() => { i++; ve(); }, ok ? 1500 : 2600);
    });
  };
  ve();
}

/* Ghép cặp */
function choiGhep(box, pool, lai) {
  const tu = pool.filter(p => p.loai === 'tu');
  const vong = 3; let v = 0, sai = 0, ghepDung = 0;
  const ve = () => {
    if (v >= vong) return ketThuc(box, ghepDung, ghepDung + sai, 'ghep', lai, `lần ghép đúng (sai ${sai} lần)`);
    const ds = []; const daVi = new Set();
    for (const p of shuffle(tu)) { if (!daVi.has(p.vi)) { ds.push(p); daVi.add(p.vi); } if (ds.length === 5) break; }
    const trai = shuffle(ds), phai = shuffle(ds); let chon = null, con = ds.length;
    box.innerHTML = `<div class="q-head"><span>Vòng ${v + 1}/${vong}</span><span>❌ ${sai}</span></div>
      <p class="muted">Chạm một chữ Hán rồi chạm nghĩa của nó.</p>
      <div class="match">${trai.map((p, i) => `<button class="opt zh" data-s="L" data-i="${i}">${esc(p.zh)}</button><button class="opt" data-s="R" data-i="${i}">${esc(phai[i].vi)}</button>`).join('')}</div>`;
    box.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      const p = b.dataset.s === 'L' ? trai[+b.dataset.i] : phai[+b.dataset.i];
      if (b.dataset.s === 'L') doc(p.zh);
      if (!chon || chon.b.dataset.s === b.dataset.s) { if (chon) chon.b.classList.remove('chon'); chon = { b, p }; b.classList.add('chon'); return; }
      if (chon.p === p) {
        chon.b.classList.add('xong'); b.classList.add('xong'); ghepDung++; con--; chon = null;
        if (!con) { v++; setTimeout(ve, 500); }
      } else {
        sai++; [b, chon.b].forEach(x => { x.classList.remove('chon'); x.classList.add('shake'); setTimeout(() => x.classList.remove('shake'), 400); });
        box.querySelector('.q-head span:last-child').textContent = '❌ ' + sai; chon = null;
      }
    });
  };
  ve();
}

/* Sắp xếp câu */
function choiXep(box, pool, lai) {
  let cau = pool.filter(p => p.loai === 'cau').map(p => ({ ...p, chu: [...p.zh].filter(c => /[㐀-鿿]/.test(c)) })).filter(p => p.chu.length >= 3 && p.chu.length <= 12);
  if (!cau.length) cau = poolTuBai(BAI_HOC.slice(0, 2)).filter(p => p.loai === 'cau').map(p => ({ ...p, chu: [...p.zh].filter(c => /[㐀-鿿]/.test(c)) }));
  const ds = pick(cau, Math.min(6, cau.length)); let i = 0, dung = 0;
  const ve = () => {
    if (i >= ds.length) return ketThuc(box, dung, ds.length, 'xep', lai);
    const q = ds[i]; let tron = shuffle(q.chu.map((c, k) => ({ c, k })));
    if (tron.map(t => t.c).join('') === q.chu.join('') && q.chu.length > 1) tron = tron.reverse();
    const dap = [];
    const veLai = () => {
      box.innerHTML = `<div class="q-head"><span>Câu ${i + 1}/${ds.length}</span><span>✅ ${dung}</span></div>
        <div class="card q-prompt" style="padding:12px"><div class="vi">«${esc(q.vi)}»</div></div>
        <div class="answer-line">${dap.map((t, j) => `<button class="tile" data-a="${j}">${esc(t.c)}</button>`).join('') || '<span class="muted" style="padding:10px">Chạm các chữ bên dưới theo đúng thứ tự…</span>'}</div>
        <div class="tiles">${tron.map((t, j) => `<button class="tile ${dap.includes(t) ? 'used' : ''}" data-t="${j}">${esc(t.c)}</button>`).join('')}</div>
        <div class="row-btn"><button class="btn vien" id="xoa" style="flex:1">⌫ Xóa</button><button class="btn" id="kt" style="flex:2" ${dap.length < q.chu.length ? 'disabled' : ''}>Kiểm tra</button></div>`;
      box.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { const t = tron[+b.dataset.t]; if (!dap.includes(t)) { dap.push(t); veLai(); } });
      box.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { dap.splice(+b.dataset.a, 1); veLai(); });
      $('#xoa').onclick = () => { dap.pop(); veLai(); };
      $('#kt').onclick = () => {
        const ok = dap.map(t => t.c).join('') === q.chu.join(''); if (ok) dung++;
        doc(q.zh);
        box.querySelector('.row-btn').outerHTML = `<div class="meo">${ok ? '✅ Đúng rồi!' : '❌ Chưa đúng. Câu đúng là:'}<br><span class="zh" style="font-size:22px">${esc(q.zh)}</span><br>${esc(q.py)}</div><button class="btn full" id="tiep">Tiếp ›</button>`;
        $('#tiep').onclick = () => { i++; ve(); };
      };
    };
    veLai();
  };
  ve();
}

/* =====================================================================
   TRỢ LÝ ẢO 小林 (Gemini) – Đóng vai luyện nói · Hỏi đáp · Rảnh tay · Nhận xét
   Khóa Gemini do người dùng tự dán, chỉ lưu trên máy này.
   ===================================================================== */
const CANH = [
  { ma: 'homnay', ten: '📅 Bài hôm nay' },
  { ma: 'tudo', ten: '💬 Tán gẫu', ai: 'chính bạn – 小林, bạn thân người Trung Quốc, tán gẫu chuyện hằng ngày', hv: 'chính mình' },
  { ma: 'nhahang', ten: '🍜 Nhà hàng', ai: 'nhân viên phục vụ nhà hàng', hv: 'khách đi ăn' },
  { ma: 'muasam', ten: '🛍️ Mua sắm', ai: 'người bán hàng ở chợ, thích mặc cả', hv: 'khách mua hàng' },
  { ma: 'khachsan', ten: '🏨 Khách sạn', ai: 'lễ tân khách sạn', hv: 'khách nhận phòng' },
  { ma: 'taxi', ten: '🚕 Taxi', ai: 'tài xế taxi hay chuyện', hv: 'khách đi taxi' },
  { ma: 'sanbay', ten: '✈️ Sân bay', ai: 'nhân viên hải quan ở sân bay', hv: 'hành khách nhập cảnh' },
  { ma: 'doitac', ten: '🤝 Gặp đối tác', ai: 'đối tác kinh doanh người Trung Quốc', hv: 'nhân viên công ty Việt Nam' },
  { ma: 'dienthoai', ten: '📞 Gọi điện hẹn', ai: 'thư ký của giám đốc Vương', hv: 'người gọi điện xin hẹn gặp' },
  { ma: 'hsk', ten: '📝 Luyện HSK nói', ai: 'giám khảo phần thi nói HSK, hỏi câu ngắn về bản thân, gia đình, công việc, sở thích', hv: 'thí sinh' }
];
const MODEL_MOI = ['gemini-3.8-flash', 'gemini-3.7-flash', 'gemini-3.6-flash', 'gemini-3.5-flash', 'gemini-flash-latest', 'gemini-2.5-flash'];
const NHAN_VAT = `Bạn là 小林 (Xiǎo Lín – Tiểu Lâm), một anh bạn người Trung Quốc vui tính, nói chuyện tự nhiên, hay đùa nhẹ nhàng, nhiệt tình khen ngợi. Bạn đang giúp anh Hảo – người Việt Nam học tiếng Trung để giao tiếp hằng ngày, làm việc, đi du lịch Trung Quốc và thi HSK. Khi nói tiếng Trung gọi anh ấy là 阿好; khi viết tiếng Việt gọi «anh Hảo», xưng «mình». Giọng điệu thoải mái như bạn bè, không giảng giải dài dòng.`;

function bai_hom_nay() { const n = ngayTiep(); return n ? ngayInfo(n).bai : BAI_HOC[BAI_HOC.length - 1]; }
function tienDoHocVien() {
  const da = BAI_HOC.filter(b => baiTienDo(b.id).some(Boolean));
  const ht = bai_hom_nay();
  if (!da.length) return `TRÌNH ĐỘ: anh Hảo mới bắt đầu (đã biết sơ sơ), sắp học Bài ${ht.id} «${ht.ten}». Dùng câu thật ngắn, từ HSK 1.`;
  const tu = [...new Set(da.flatMap(b => b.tu.map(w => w[0])))].join('、');
  const cau = da.flatMap(b => b.cau.map(c => c[0])).slice(-30).join(' ');
  return `TIẾN ĐỘ: anh Hảo đã học ${da.length}/${BAI_HOC.length} bài (${da.map(b => b.ten).join(', ')}); bài đang học: Bài ${ht.id} «${ht.ten}».
Từ vựng đã học: ${tu}
Mẫu câu đã học: ${cau}
Hãy ưu tiên dùng các từ và mẫu câu này; mỗi lượt chỉ thêm tối đa 1 từ mới (và giải nghĩa từ mới đó trong "giai_thich").`;
}
function canhHienTai() {
  const c = CANH.find(x => x.ma === S.canh) || CANH[0];
  if (c.ma !== 'homnay') return c;
  const b = bai_hom_nay();
  return { ...c, ai: `người cùng trò chuyện trong chủ đề của Bài ${b.id} «${b.ten}» (đóng vai phù hợp với đoạn hội thoại mẫu)`, hv: 'chính mình', bai: b };
}
function loiNhacVai(c) {
  const mau = c.bai ? `\nĐoạn hội thoại mẫu của bài (dựa vào đây để hỏi đáp, biến đổi nhẹ cho tự nhiên):\n${c.bai.hoiThoai.map(h => h[0] + ': ' + h[1]).join('\n')}\nMẫu câu của bài: ${c.bai.cau.map(x => x[0]).join(' ')}` : '';
  return `${NHAN_VAT}
CHẾ ĐỘ: ĐÓNG VAI LUYỆN NÓI. Bạn đóng vai ${c.ai}; anh Hảo đóng vai ${c.hv}. Giữ đúng vai nhưng vẫn vui vẻ, tự nhiên.${mau}
${tienDoHocVien()}
QUY TẮC:
1. Mỗi lượt chỉ 1–2 câu tiếng Trung ngắn, tự nhiên như người bản xứ nói. Luôn kết thúc bằng một câu hỏi hoặc tình huống để anh Hảo đáp lại.
2. Tin nhắn của anh Hảo thường do máy nhận giọng nói chuyển thành chữ nên có thể sai chữ đồng âm; đoán được ý thì hiểu theo ý đúng, không bắt lỗi chữ.
3. Câu tiếng Trung của anh Hảo sai ngữ pháp hoặc chưa tự nhiên: trong "giai_thich" sửa ngắn bằng tiếng Việt kèm câu đúng (chữ Hán + pinyin). Nói đúng thì khen một câu thật ngắn, vui.
4. Anh Hảo viết tiếng Việt (hỏi cách nói, chưa hiểu): trả lời trong "giai_thich" bằng tiếng Việt rồi tiếp tục vai bằng tiếng Trung.
5. "goi_y" là một câu tiếng Trung đơn giản anh Hảo có thể dùng để đáp lại.
6. Pinyin có dấu thanh, chính xác. Chỉ dùng chữ giản thể. Không bịa thông tin.
Chỉ trả về đúng một đối tượng JSON:
{"zh":"","pinyin":"","vi":"","giai_thich":"","goi_y":{"zh":"","pinyin":"","vi":""}}`;
}
function loiNhacHoiDap() {
  return `${NHAN_VAT}
CHẾ ĐỘ: HỎI ĐÁP. Anh Hảo hỏi bằng tiếng Việt (có thể do nhận giọng nói nên sai chính tả, thiếu dấu).
- Nhờ dịch / hỏi cách nói: đưa câu tiếng Trung tự nhiên nhất, dùng được ngay trong giao tiếp, vào "zh","pinyin","vi"; "giai_thich" nói ngắn khi nào dùng, lưu ý lịch sự/thân mật; "vi_du" thêm 1–2 cách nói khác hoặc câu đáp thường gặp.
- Hỏi ngữ pháp, nghĩa từ, phát âm, văn hóa giao tiếp Trung Quốc: trả lời trong "giai_thich" (ngắn gọn, dễ hiểu, vui), "zh" là một câu ví dụ chính, "vi_du" 1–2 ví dụ.
- Câu hỏi không liên quan việc học tiếng Trung: trả lời rất ngắn, vui vẻ rồi gợi ý một câu tiếng Trung liên quan để học.
${tienDoHocVien()}
Pinyin có dấu thanh, chính xác. Chỉ dùng chữ giản thể. Không chắc thì nói rõ, không bịa.
Chỉ trả về đúng một đối tượng JSON:
{"zh":"","pinyin":"","vi":"","giai_thich":"","vi_du":[{"zh":"","pinyin":"","vi":""}]}`;
}
const LOI_NHAC_NHAN_XET = `${NHAN_VAT}
Dưới đây là đoạn hội thoại luyện nói giữa anh Hảo và bạn. Hãy chấm và nhận xét phần tiếng Trung anh Hảo đã nói (bỏ qua lỗi chữ đồng âm do máy nhận giọng nói). Nhận xét bằng tiếng Việt, vui vẻ, khích lệ, cụ thể.
Chỉ trả về JSON:
{"diem":0,"nhan_xet":"2–3 câu","diem_tot":["điểm làm tốt"],"can_sua":[{"sai":"câu anh Hảo nói","dung":"câu đúng (chữ Hán)","pinyin":"","giai_thich":"ngắn"}],"tu_nen_hoc":[{"zh":"","pinyin":"","vi":""}]}
"diem" từ 0 đến 100; tối đa 3 mục "can_sua" và 3 mục "tu_nen_hoc".`;

function docJSON(t) {
  try { return JSON.parse(t); } catch (e) { }
  const m = String(t).match(/\{[\s\S]*\}/); if (m) { try { return JSON.parse(m[0]); } catch (e) { } }
  return { zh: '', pinyin: '', vi: '', giai_thich: t };
}
async function goiGemini(contents, sys) {
  const ds = [S.model, S.modelDung, ...MODEL_MOI].filter((v, i, a) => v && a.indexOf(v) === i);
  for (const m of ds) {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(m)}:generateContent`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': S.key },
      body: JSON.stringify({ systemInstruction: { parts: [{ text: sys }] }, contents, generationConfig: { responseMimeType: 'application/json', temperature: 0.9 } })
    });
    if (r.ok) {
      const j = await r.json();
      const t = (j.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text || '').join('');
      if (m !== S.modelDung) { S.modelDung = m; save(); }
      return t;
    }
    const body = await r.text();
    if (/API key not valid|API_KEY_INVALID/i.test(body)) throw new Error('Khóa Gemini không đúng. Vào Cài đặt kiểm tra lại khóa.');
    if (r.status === 429) throw new Error('Đã dùng hết lượt miễn phí trong lúc này. Đợi một lát (hoặc sang ngày mai) rồi thử lại.');
    if (r.status === 403) throw new Error('Khóa Gemini chưa được cấp quyền. Hãy tạo khóa mới tại Google AI Studio.');
    if (r.status === 404 || (r.status === 400 && /model/i.test(body))) continue;
    throw new Error('Gemini báo lỗi ' + r.status + '. Thử lại sau.');
  }
  throw new Error('Không tìm thấy mô hình Gemini phù hợp. Vào Cài đặt để trống ô mô hình rồi thử lại.');
}

/* Hiển thị */
const nutNghe = (zh, nho) => `<button class="say" ${nho ? 'style="width:30px;height:30px;font-size:13px;display:inline-grid;vertical-align:middle"' : ''} data-say="${esc(zh)}">🔊</button>`;
function aiMsgHTML(o) {
  const g = o.goi_y || {}; const vd = Array.isArray(o.vi_du) ? o.vi_du.filter(x => x && x.zh) : [];
  return `<div class="msg ai"><div class="ai-ten">小林</div>
    ${o.zh ? `<div class="zh">${esc(o.zh)}</div>${S.showPy ? `<div class="py">${esc(o.pinyin)}</div>` : ''}<div class="vi">${esc(o.vi)}</div>
    <div class="acts">${nutNghe(o.zh)}<button class="say" data-say="${esc(o.zh)}" data-cham="1">🐢</button></div>` : ''}
    ${o.giai_thich ? `<div class="note">💡 ${esc(o.giai_thich)}</div>` : ''}
    ${vd.map(v => `<div class="goiy"><span class="zh">${esc(v.zh)}</span> ${nutNghe(v.zh, 1)}<br>${esc(v.pinyin || '')}<br><i>${esc(v.vi || '')}</i></div>`).join('')}
    ${g.zh ? `<div class="goiy">Gợi ý trả lời: <span class="zh">${esc(g.zh)}</span> ${nutNghe(g.zh, 1)}<br>${esc(g.pinyin || '')}<br><i>${esc(g.vi || '')}</i></div>` : ''}
  </div>`;
}
function nhanXetHTML(o) {
  const d = Math.max(0, Math.min(100, +o.diem || 0));
  return `<div class="msg ai nx"><div class="ai-ten">🏁 Nhận xét buổi luyện</div>
    <div class="nx-diem">${d}<small>/100</small></div><p style="margin:4px 0">${esc(o.nhan_xet || '')}</p>
    ${(o.diem_tot || []).length ? `<div class="goiy">👍 ${(o.diem_tot || []).map(esc).join('<br>👍 ')}</div>` : ''}
    ${(o.can_sua || []).map(c => `<div class="note">✏️ <s>${esc(c.sai)}</s> → <span class="zh">${esc(c.dung)}</span> ${c.dung ? nutNghe(c.dung, 1) : ''}<br>${esc(c.pinyin || '')}<br><i>${esc(c.giai_thich || '')}</i></div>`).join('')}
    ${(o.tu_nen_hoc || []).length ? `<div class="goiy"><b>Từ nên học thêm:</b><br>${o.tu_nen_hoc.map(t => `<span class="zh">${esc(t.zh)}</span> ${esc(t.pinyin || '')} – ${esc(t.vi || '')} ${nutNghe(t.zh, 1)}`).join('<br>')}</div>` : ''}
  </div>`;
}

/* Đọc câu AI rồi (nếu rảnh tay) tự bật micro */
function docRoi(text, xong) {
  if (!('speechSynthesis' in window) || !text) { xong && xong(); return; }
  speechSynthesis.cancel();
  const u = taoLoi(text); let da = false;
  const ket = () => { if (!da) { da = true; xong && xong(); } };
  u.onend = ket; u.onerror = ket;
  speechSynthesis.speak(u);
  setTimeout(() => { if (!speechSynthesis.speaking) ket(); }, 15000);
}

let dangGui = false, dangNghe = false;
function viewAI() {
  if (!S.key) {
    app.innerHTML = biaMuc('ai', 'Trợ lý 小林', '小林', 'Bạn luyện nói tiếng Trung') + `
      <div class="card steps-guide"><p>小林 (Tiểu Lâm) là trợ lý ảo dùng Gemini của Google: đóng vai người bán hàng, lễ tân, đối tác… để anh luyện nói, và trả lời mọi câu hỏi về tiếng Trung. Cần một <b>khóa Gemini miễn phí</b>, chỉ dán một lần:</p>
      <ol><li>Mở <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a>, đăng nhập bằng tài khoản Gmail.</li>
      <li>Bấm <b>Create API key</b> (Tạo khóa API), chọn dự án bất kỳ.</li><li>Bấm biểu tượng sao chép để chép khóa (dãy chữ bắt đầu bằng <b>AIza…</b>).</li><li>Dán vào ô dưới đây rồi bấm Lưu.</li></ol>
      <input type="password" id="k" placeholder="Dán khóa Gemini vào đây (AIza…)" autocomplete="off">
      <button class="btn full" id="luuK" style="margin-top:10px">Lưu khóa</button>
      <p class="muted">Khóa chỉ lưu trên điện thoại này, không gửi cho ai khác ngoài Google. Không chia sẻ khóa cho người khác.</p></div>`;
    $('#luuK').onclick = () => { const v = $('#k').value.trim(); if (v.length < 20) return toast('Khóa chưa đúng, kiểm tra lại nhé'); S.key = v; save(); viewAI(); };
    return;
  }
  const hd = S.aiMode === 'hoidap';
  const c = canhHienTai();
  const ls = () => hd ? S.chatHD : S.chat;
  app.innerHTML = biaMuc('ai', 'Trợ lý 小林', '小林', 'Bạn luyện nói tiếng Trung') + `
    <div class="seg"><button class="${hd ? '' : 'on'}" data-mode="vai">🎭 Đóng vai luyện nói</button><button class="${hd ? 'on' : ''}" data-mode="hoidap">❓ Hỏi đáp</button></div>
    ${hd ? `<p class="muted" style="margin:8px 0 0">Hỏi bằng tiếng Việt: «Nói "tôi bị lạc đường" thế nào?», «了 dùng khi nào?», «Cách từ chối lịch sự»… Bấm 🎤 để nói tiếng Việt.</p>`
      : `<div class="chips" style="margin-top:10px">${CANH.map(x => `<button class="chip ${x.ma === c.ma ? 'on' : ''}" data-canh="${x.ma}">${x.ten}</button>`).join('')}</div>
      <p class="muted" style="margin:6px 0 0">${c.bai ? `Luyện theo <b>Bài ${c.bai.id}. ${esc(c.bai.ten)}</b>.` : `小林 đóng vai <b>${esc(c.ai)}</b>.`} Anh nói tiếng Trung (🎤) hoặc gõ chữ.</p>
      <label class="ranh"><input type="checkbox" id="ranh" ${S.ranhTay ? 'checked' : ''}> <span><b>🎧 Rảnh tay</b> – 小林 nói xong tự bật micro nghe anh trả lời</span></label>`}
    <div class="chat" id="chat"></div>
    <div class="trang-thai" id="tt" hidden></div>
    <div class="composer"><button class="mic" id="aiMic" aria-label="Nói">🎤</button><textarea id="aiIn" rows="1" maxlength="300" placeholder="${hd ? 'Hỏi 小林 bằng tiếng Việt…' : 'Nói 🎤 hoặc gõ ở đây…'}"></textarea><button class="btn" id="aiGui" style="min-height:46px">Gửi</button></div>
    <div class="row-btn" style="justify-content:center">${hd ? '' : '<button class="btn vang nho" id="nx">🏁 Kết thúc & nhận xét</button>'}<button class="btn vien nho" id="moi">↺ Trò chuyện mới</button></div>`;
  const chat = $('#chat');
  const trangThai = t => { const el = $('#tt'); if (!el) return; el.hidden = !t; el.textContent = t || ''; };
  const veChat = () => {
    chat.innerHTML = ls().filter(m => !m.an).map(m => m.role === 'user' ? `<div class="msg user">${esc(m.text)}</div>` : (m.nx ? nhanXetHTML(docJSON(m.text)) : aiMsgHTML(docJSON(m.text)))).join('')
      + (dangGui ? '<div class="typing">小林 đang trả lời…</div>' : '')
      + (!ls().length && hd ? `<div class="msg ai"><div class="ai-ten">小林</div>你好，阿好！ Anh Hảo muốn hỏi gì về tiếng Trung cứ hỏi mình nhé – dịch câu, hỏi ngữ pháp, cách nói cho lịch sự… 😄</div>` : '');
    chat.lastElementChild?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  };
  const conTrang = () => location.hash.startsWith('#/ai');
  async function ngheVaGui() {
    if (!SR) { toast('Trình duyệt chưa nghe được giọng nói – hãy gõ chữ'); return; }
    if (dangNghe || dangGui) return;
    dangNghe = true; $('#aiMic')?.classList.add('on'); trangThai(hd ? '🎧 Đang nghe tiếng Việt… hãy nói câu hỏi' : '🎧 Đang nghe… anh nói đi');
    try {
      const alts = await nghe(hd ? 'vi-VN' : 'zh-CN');
      dangNghe = false; $('#aiMic')?.classList.remove('on'); trangThai('');
      if (!conTrang()) return;
      if (S.ranhTay && !hd) gui(alts[0]); else { $('#aiIn').value = alts[0]; $('#aiIn').focus(); }
    } catch (e) {
      dangNghe = false; $('#aiMic')?.classList.remove('on');
      trangThai(e === 'no-speech' ? '⏸ Chưa nghe thấy gì – bấm 🎤 để nói tiếp' : '⚠️ Không dùng được micro');
    }
  }
  async function gui(text, an = false) {
    if (dangGui) return; text = (text || '').trim().slice(0, 300); if (!text) return;
    const list = ls();
    list.push({ role: 'user', text, an }); while (list.length > 30) list.shift();
    dangGui = true; veChat(); $('#aiGui').disabled = true;
    try {
      const contents = list.filter(m => !m.nx).map(m => ({ role: m.role, parts: [{ text: m.text }] }));
      const t = await goiGemini(contents, hd ? loiNhacHoiDap() : loiNhacVai(c));
      list.push({ role: 'model', text: t }); save();
      dangGui = false; if (!conTrang()) return; veChat();
      const o = docJSON(t);
      if (!hd && S.ranhTay) docRoi(o.zh, () => { if (conTrang() && S.ranhTay && S.aiMode !== 'hoidap') ngheVaGui(); });
      else if (o.zh) doc(o.zh);
    } catch (e) {
      list.pop(); dangGui = false; if (!conTrang()) return; veChat(); toast(e.message);
      chat.insertAdjacentHTML('beforeend', `<div class="meo">⚠️ ${esc(e.message)}</div>`);
    }
    if ($('#aiGui')) $('#aiGui').disabled = false; save();
  }
  async function nhanXet() {
    const noi = S.chat.filter(m => m.role === 'user' && !m.an);
    if (noi.length < 2) return toast('Nói chuyện thêm vài câu rồi hãy nhận xét nhé');
    if (dangGui) return;
    S.ranhTay = false; if ($('#ranh')) $('#ranh').checked = false; speechSynthesis?.cancel();
    const bien = S.chat.filter(m => !m.an && !m.nx).map(m => m.role === 'user' ? 'Anh Hảo: ' + m.text : '小林: ' + (docJSON(m.text).zh || '')).join('\n');
    dangGui = true; veChat();
    try {
      const t = await goiGemini([{ role: 'user', parts: [{ text: bien }] }], LOI_NHAC_NHAN_XET);
      S.chat.push({ role: 'model', text: t, nx: true }); save();
    } catch (e) { toast(e.message); }
    dangGui = false; if (conTrang()) veChat();
  }
  document.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { speechSynthesis?.cancel(); S.aiMode = b.dataset.mode; save(); viewAI(); });
  document.querySelectorAll('[data-canh]').forEach(b => b.onclick = () => { if (S.canh === b.dataset.canh) return; speechSynthesis?.cancel(); S.canh = b.dataset.canh; S.chat = []; save(); viewAI(); });
  if ($('#ranh')) $('#ranh').onchange = e => { S.ranhTay = e.target.checked; save(); toast(S.ranhTay ? 'Đã bật rảnh tay: 小林 nói xong sẽ tự nghe anh' : 'Đã tắt rảnh tay'); if (S.ranhTay && ls().length && !dangGui) ngheVaGui(); };
  $('#aiGui').onclick = () => { const v = $('#aiIn').value; $('#aiIn').value = ''; gui(v); };
  $('#aiIn').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('#aiGui').click(); } };
  $('#aiMic').onclick = () => ngheVaGui();
  if ($('#nx')) $('#nx').onclick = nhanXet;
  $('#moi').onclick = () => { speechSynthesis?.cancel(); if (hd) S.chatHD = []; else S.chat = []; save(); viewAI(); };
  veChat();
  if (!hd && !S.chat.length) gui('Hãy bắt đầu tình huống bằng câu chào / câu hỏi đầu tiên của bạn.', true);
}

/* =====================================================================
   KHO TỪ HSK 1–5
   ===================================================================== */
function dongTu(w, n) {
  const da = S.cards[w[0]];
  return `<div class="item-wrap" data-wrap><div class="item tu-hsk">
    <button class="say" data-say="${esc(w[0])}" aria-label="Nghe">🔊</button>
    <div class="txt"><div class="zh">${esc(w[0])}</div>${S.showPy ? `<div class="py">${esc(w[1])}</div>` : ''}<div class="vi">${esc(w[2])}</div></div>
    ${n ? `<span class="so-tt">${n}</span>` : ''}${da ? `<span class="da-the" title="Đã có trong Thẻ từ">${da.b >= 3 ? '⭐' : '🃏'}</span>` : ''}
    <button class="mic" data-mic="${esc(w[0])}" aria-label="Luyện nói">🎤</button>
  </div><div class="kq" hidden></div></div>`;
}
function viewHSK(a, b) {
  if (a === 'ngay') {
    const n = Math.min(Math.max(+b || 1, 1), TONG_NGAY), ds = tuHskNgay(n), L = capCua(ds[0]?.[0]);
    app.innerHTML = `<a class="back" href="#/">‹ Lộ trình</a>` + biaMuc('hsk' + (L || 1), `Từ HSK ngày ${n}`, 'HSK ' + (L || ''), `${ds.length} từ mới`) + `
      <div class="row-btn" style="margin-bottom:10px"><button class="btn vang nho" id="docHet">🔊 Nghe tất cả</button><a class="btn vien nho" href="#/hsk/ngay/${Math.max(1, n - 1)}">‹ Ngày ${Math.max(1, n - 1)}</a><a class="btn vien nho" href="#/hsk/ngay/${Math.min(TONG_NGAY, n + 1)}">Ngày ${Math.min(TONG_NGAY, n + 1)} ›</a></div>
      ${ds.map(w => dongTu(w)).join('')}
      <div class="row-btn" style="margin:12px 0"><button class="btn" id="themNgay">🃏 Thêm ${ds.length} từ vào Thẻ từ</button><button class="btn vien" id="onNgay">✏️ Kiểm tra nhanh</button></div>
      <div id="quiz"></div>
      <p class="muted">Các từ này cũng tự vào Thẻ từ khi anh bấm «Xong ngày ${n}» trong bài học.</p>`;
    $('#docHet').onclick = () => { speechSynthesis.cancel(); ds.forEach(w => speechSynthesis.speak(taoLoi(w[0]))); };
    $('#themNgay').onclick = () => { themTu(ds); save(); toast('Đã thêm vào Thẻ từ'); viewHSK('ngay', n); };
    $('#onNgay').onclick = () => {
      const pool = ds.map(w => ({ zh: w[0], py: w[1], vi: w[2], loai: 'tu' }));
      const them = poolHSK(L || 1).filter(p => !ds.some(w => w[0] === p.zh));
      choiTracNghiem($('#quiz'), pool.length >= 4 ? pool : pool.concat(pick(them, 4)), { soCau: ds.length, kieu: 'tron', tenBest: 'hskngay', sauKhi: () => viewHSK('ngay', n) });
      $('#quiz').scrollIntoView({ behavior: 'smooth' });
    };
    return;
  }
  const L = Math.min(Math.max(+a || 1, 1), 5), ds = HSK_CAP[L] || [];
  const daCo = ds.filter(w => S.cards[w[0]]).length, thuoc = ds.filter(w => (S.cards[w[0]] || {}).b >= 3).length;
  const moTa = L <= 3 ? 'trong lộ trình' : 'mở rộng';
  app.innerHTML = biaMuc('hsk' + L, `Từ vựng HSK ${L}`, 'HSK ' + L, `${ds.length} từ · ${moTa}`) + `
    <div class="seg cap">${Object.keys(HSK_CAP).map(k => `<a href="#/hsk/${k}" class="${+k === L ? 'on' : ''}">HSK ${k}</a>`).join('')}</div>
    <div class="stats" style="margin-top:10px"><div><b>${ds.length}</b><span>Số từ</span></div><div><b>${daCo}</b><span>Đã vào thẻ</span></div><div><b>${thuoc}</b><span>Đã thuộc</span></div></div>
    <div class="row-btn" style="margin-bottom:10px"><button class="btn nho" id="themCap">🃏 Thêm cả HSK ${L} vào Thẻ từ</button><button class="btn vien nho" id="choiCap">🎲 Chơi trò chơi HSK ${L}</button></div>
    <input type="text" id="tim" placeholder="Tìm chữ Hán, pinyin hoặc nghĩa…" autocomplete="off">
    <div id="dsTu" style="margin-top:10px"></div><div class="row-btn" style="justify-content:center"><button class="btn vien nho" id="them" hidden>Xem thêm</button></div>`;
  let loc = ds, hien = 40;
  const boDau = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').toLowerCase();
  const ve = () => { $('#dsTu').innerHTML = loc.slice(0, hien).map(w => dongTu(w, ds.indexOf(w) + 1)).join('') || '<p class="muted">Không tìm thấy từ nào.</p>'; $('#them').hidden = hien >= loc.length; };
  $('#tim').oninput = e => { const q = boDau(e.target.value.trim()); loc = q ? ds.filter(w => boDau(w.join(' ')).includes(q)) : ds; hien = 40; ve(); };
  $('#them').onclick = () => { hien += 60; ve(); };
  $('#themCap').onclick = () => { themTu(ds); save(); toast(`Đã thêm ${ds.length} từ HSK ${L} vào Thẻ từ`); viewHSK(L); };
  $('#choiCap').onclick = () => { phamVi = 'hsk' + L; location.hash = '#/choi'; };
  ve();
}

/* =====================================================================
   🎭 PHIM TÌNH HUỐNG – hoạt hình vẽ trong app + giọng Gemini tự nhiên
   Giọng tạo một lần bằng khóa Gemini rồi lưu trong máy (IndexedDB);
   chưa có khóa / hết lượt thì dùng giọng đọc của điện thoại.
   ===================================================================== */
const KHO_AM = (() => {
  let dbp;
  const mo = () => dbp || (dbp = new Promise((res, rej) => { try { const r = indexedDB.open('tieng-trung-am', 1); r.onupgradeneeded = () => r.result.createObjectStore('am'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); } catch (e) { rej(e); } }));
  return {
    lay: async k => { try { const db = await mo(); return await new Promise(res => { const q = db.transaction('am').objectStore('am').get(k); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); }); } catch (e) { return null; } },
    luu: async (k, v) => { try { const db = await mo(); await new Promise(res => { const t = db.transaction('am', 'readwrite'); t.objectStore('am').put(v, k); t.oncomplete = res; t.onerror = res; }); } catch (e) { } }
  };
})();
function pcmSangWav(b64, rate) {
  const bin = atob(b64), n = bin.length, buf = new ArrayBuffer(44 + n), v = new DataView(buf), u = new Uint8Array(buf);
  const ghi = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  ghi(0, 'RIFF'); v.setUint32(4, 36 + n, true); ghi(8, 'WAVE'); ghi(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); ghi(36, 'data'); v.setUint32(40, n, true);
  for (let i = 0; i < n; i++) u[44 + i] = bin.charCodeAt(i);
  return new Blob([buf], { type: 'audio/wav' });
}
const TTS_MODELS = ['gemini-3.1-flash-tts-preview', 'gemini-2.5-flash-preview-tts', 'gemini-3.8-flash-tts', 'gemini-2.5-flash-tts'];
async function giongGemini(zh, voice, phong) {
  const ds = [S.ttsModel, ...TTS_MODELS].filter((v, i, a) => v && a.indexOf(v) === i);
  let loi = '';
  for (const m of ds) {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(m)}:generateContent`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': S.key },
      body: JSON.stringify({
        contents: [{ parts: [{ text: `Speak as ${phong}. Say this line in natural, conversational Mandarin Chinese (Putonghua) at a relaxed everyday pace, with real emotion: ${zh}` }] }],
        generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } } }
      })
    });
    if (r.ok) {
      const j = await r.json();
      const part = (j.candidates?.[0]?.content?.parts || []).find(p => p.inlineData && p.inlineData.data);
      if (part) { if (S.ttsModel !== m) { S.ttsModel = m; save(); } const rate = +((/rate=(\d+)/.exec(part.inlineData.mimeType || '') || [])[1]) || 24000; return pcmSangWav(part.inlineData.data, rate); }
      loi = 'không có âm thanh'; continue;
    }
    const body = await r.text();
    if (/API key not valid|API_KEY_INVALID/i.test(body)) throw new Error('Khóa Gemini không đúng. Vào Cài đặt kiểm tra lại.');
    if (r.status === 429) { const e = new Error('Hết lượt tạo giọng miễn phí lúc này'); e.het = true; throw e; }
    loi = 'mã ' + r.status;
  }
  throw new Error('Gemini chưa tạo được giọng (' + loi + ').');
}
const khoaAm = (p, i) => { const nv = p.nv.find(n => n.ma === p.cau[i][0]); return `${p.id}|${i}|${nv.giong}|${p.cau[i][1]}`; };
async function demAmCo(p) { let c = 0; for (let i = 0; i < p.cau.length; i++) if (await KHO_AM.lay(khoaAm(p, i))) c++; return c; }
async function taoGiongPhim(p, baoTien) {
  for (let i = 0; i < p.cau.length; i++) {
    const k = khoaAm(p, i); if (await KHO_AM.lay(k)) { baoTien(i + 1); continue; }
    const nv = p.nv.find(n => n.ma === p.cau[i][0]);
    let blob, thu = 0;
    while (!blob) {
      try { blob = await giongGemini(p.cau[i][1], nv.giong, nv.phong); }
      catch (e) { if (e.het && thu++ < 1) { baoTien(i, 'Đang chờ Gemini 30 giây…'); await new Promise(r => setTimeout(r, 30000)); continue; } throw e; }
    }
    await KHO_AM.luu(k, blob); baoTien(i + 1);
  }
}

/* ---------- Vẽ cảnh và nhân vật (SVG) ---------- */
const DA = '#f2d3b3';
function veNguoi(nv, x) {
  const toc = nv.toc === 'hoi' ? '#5b4a40' : '#2b1d16';
  const tocSau = nv.toc === 'dai' ? `<path d="M-33 20 Q-36 70 -22 92 L22 92 Q36 70 33 20 Z" fill="${toc}"/>` : '';
  const tocTruoc = nv.toc === 'bui' ? `<circle cx="0" cy="-30" r="13" fill="${toc}"/><path d="M-31 18 Q-32 -18 0 -20 Q32 -18 31 18 Q24 0 0 -4 Q-20 -2 -31 18Z" fill="${toc}"/>`
    : nv.toc === 'dai' ? `<path d="M-32 22 Q-33 -18 0 -20 Q33 -18 32 22 Q26 2 6 -2 Q-18 4 -32 22Z" fill="${toc}"/>`
      : `<path d="M-31 12 Q-30 -20 0 -20 Q30 -20 31 12 Q22 -2 -4 -6 Q-22 -4 -31 12Z" fill="${toc}"/>`;
  return `<g class="nguoi" data-ma="${nv.ma}" transform="translate(${x} 96)"><g class="than">
    ${tocSau}
    <path d="M-46 150 L-46 92 Q-46 62 -16 58 L16 58 Q46 62 46 92 L46 150 Z" fill="${nv.ao}"/>
    <path d="M-12 58 L0 76 L12 58 Z" fill="${DA}"/><rect x="-8" y="40" width="16" height="20" fill="${DA}"/>
    <ellipse cx="0" cy="12" rx="30" ry="33" fill="${DA}"/>
    ${tocTruoc}
    <g class="mat"><ellipse cx="-11" cy="12" rx="3" ry="3.6" fill="#2b1d16"/><ellipse cx="11" cy="12" rx="3" ry="3.6" fill="#2b1d16"/></g>
    <ellipse cx="-19" cy="24" rx="5" ry="3" fill="#f0a9a0" opacity=".55"/><ellipse cx="19" cy="24" rx="5" ry="3" fill="#f0a9a0" opacity=".55"/>
    <ellipse class="mieng" cx="0" cy="30" rx="7" ry="2.4" fill="#8c2f2a"/>
  </g></g>`;
}
function veCanh(p) {
  const m = p.mau, bien = `<g transform="translate(200 30)"><rect x="-58" y="-18" width="116" height="34" rx="6" fill="#7f1711"/><rect x="-54" y="-14" width="108" height="26" rx="4" fill="none" stroke="#e8b532" stroke-width="1.5"/><text x="0" y="6" text-anchor="middle" font-size="18" fill="#f8e7b9" font-family="Noto Serif SC,serif">${esc(p.bien)}</text></g>`;
  const den = x => `<g transform="translate(${x} 0)"><line x1="0" y1="0" x2="0" y2="14" stroke="#7f1711"/><ellipse cx="0" cy="26" rx="11" ry="13" fill="#c0392b"/><rect x="-5" y="37" width="10" height="5" fill="#e8b532"/></g>`;
  let nen = `<rect width="400" height="240" fill="${m}"/>`, truoc = '';
  if (p.canh === 'quay') {
    nen += `<rect y="150" width="400" height="90" fill="#00000010"/><g opacity=".55">${[0, 1, 2].map(r => `<rect x="${r * 140 + 18}" y="62" width="110" height="6" rx="2" fill="#a07a55"/>` + [0, 1, 2, 3].map(c => `<rect x="${r * 140 + 24 + c * 26}" y="${44}" width="16" height="18" rx="3" fill="${['#e07a5f', '#3f7f74', '#c9a45c', '#6d597a'][(r + c) % 4]}"/>`).join('')).join('')}</g>` + bien;
    truoc = `<rect x="0" y="196" width="400" height="44" fill="#8a5a3c"/><rect x="0" y="192" width="400" height="8" fill="#a8744f"/>`;
  } else if (p.canh === 'hanh-lang') {
    nen += `<rect y="200" width="400" height="40" fill="#cdbfa3"/>${[60, 330].map((x, i) => `<rect x="${x - 34}" y="70" width="68" height="132" rx="3" fill="${i ? '#8a5a3c' : '#a8744f'}"/><circle cx="${x + 22}" cy="140" r="3.5" fill="#e8b532"/><rect x="${x - 16}" y="82" width="32" height="16" rx="3" fill="#f8e7b9"/><text x="${x}" y="95" text-anchor="middle" font-size="12" fill="#5a3a2a">${i ? '301' : esc(p.bien)}</text>`).join('')}<path d="M196 200 q-14 -40 4 -64 q18 24 4 64z" fill="#3f7f74"/><rect x="186" y="196" width="28" height="18" rx="3" fill="#a8443a"/>`;
  } else if (p.canh === 'xe') {
    nen += `<rect width="400" height="150" fill="#bcd3e0"/>${[20, 70, 130, 230, 300, 350].map((x, i) => `<rect x="${x}" y="${60 + (i % 3) * 18}" width="${36 + (i % 2) * 14}" height="${100 - (i % 3) * 18}" fill="#8fa9b9"/>`).join('')}<rect y="138" width="400" height="12" fill="#6b7a82"/><path d="M0 0 H400 V40 Q200 20 0 40Z" fill="#2f3e46"/>`;
    truoc = `<path d="M0 205 Q200 182 400 205 V240 H0Z" fill="#2f3e46"/><circle cx="290" cy="212" r="22" fill="none" stroke="#111" stroke-width="7"/><rect x="40" y="208" width="64" height="12" rx="4" fill="#6b7a82"/><text x="72" y="217" text-anchor="middle" font-size="8" fill="#e8f0f3">${esc(p.bien)}</text>`;
  } else if (p.canh === 'cho') {
    nen += `<rect y="150" width="400" height="90" fill="#d9b98a"/>` + [...Array(10)].map((_, i) => `<path d="M${i * 40} 0 h40 v38 q-20 14 -40 0z" fill="${i % 2 ? '#fff3d1' : '#c0392b'}"/>`).join('') + `<g transform="translate(0 20)">${bien}</g>`;
    truoc = `<rect x="0" y="190" width="400" height="50" fill="#8a5a3c"/>` + [...Array(14)].map((_, i) => `<circle cx="${14 + i * 28}" cy="${188 - (i % 3) * 4}" r="12" fill="${['#f4a261', '#e9c46a', '#e76f51', '#9bc53d'][i % 4]}"/>`).join('');
  } else if (p.canh === 'ban-an') {
    nen += [40, 128, 272, 360].map(den).join('') + `<rect x="150" y="4" width="100" height="28" rx="4" fill="#7f1711"/><text x="200" y="24" text-anchor="middle" font-size="16" fill="#f8e7b9" font-family="Noto Serif SC,serif">${esc(p.bien)}</text>`;
    truoc = `<ellipse cx="200" cy="230" rx="230" ry="44" fill="#7a4b3a"/><ellipse cx="200" cy="206" rx="44" ry="14" fill="#444"/><ellipse cx="200" cy="200" rx="40" ry="11" fill="#c0392b"/><path d="M188 186 q-6 -12 2 -22 M204 184 q-6 -12 2 -22 M218 186 q-6 -12 2 -22" stroke="#fff" stroke-width="2" fill="none" opacity=".7" class="khoi"/>`;
  } else if (p.canh === 'van-phong') {
    nen += `<rect x="40" y="30" width="150" height="100" fill="#cfe0e8" stroke="#8a7a66" stroke-width="5"/>${[50, 78, 110, 140, 165].map((x, i) => `<rect x="${x}" y="${70 + (i % 2) * 16}" width="20" height="${60 - (i % 2) * 16}" fill="#9fb4c0"/>`).join('')}<rect x="250" y="6" width="96" height="30" rx="4" fill="#2f3e46"/><text x="298" y="27" text-anchor="middle" font-size="14" fill="#e8f0f3" font-family="Noto Serif SC,serif">${esc(p.bien)}</text><path d="M370 196 q-14 -46 6 -70 q18 26 6 70z" fill="#3f7f74"/>`;
    truoc = `<rect x="0" y="198" width="400" height="42" fill="#6b4f3a"/><rect x="0" y="194" width="400" height="8" fill="#8a6a50"/><rect x="176" y="182" width="48" height="14" rx="3" fill="#f8f1e4"/><ellipse cx="150" cy="192" rx="9" ry="5" fill="#fff"/>`;
  }
  const vtX = { trai: 105, phai: 295, giua: 200 };
  const ng = p.nv.map(n => veNguoi(n, p.nv.length > 2 ? ({ trai: 80, giua: 200, phai: 320 })[n.vt] : vtX[n.vt] || 200)).join('');
  return `<svg viewBox="0 0 400 240" class="canh-svg" role="img" aria-label="${esc(p.ten)}">${nen}${ng}${truoc}</svg>`;
}

/* ---------- Danh sách & trình chiếu ---------- */
let phienTH = 0, amDangPhat = null;
function dungPhimTH() { phienTH++; if (amDangPhat) { try { amDangPhat.pause(); } catch (e) { } amDangPhat = null; } if ('speechSynthesis' in window) speechSynthesis.cancel(); }
function theTH() {
  return `<h3 class="tieu-muc">🎭 Phim tình huống của 小林 (${PHIM_TH.length} phim)</h3>
    <p class="muted" style="margin-top:-4px">Phim hoạt hình đời sống, giọng lồng tự nhiên. Chọn một nhân vật để anh lồng tiếng.</p>
    <div class="luoi-th">${PHIM_TH.map((p, i) => { const d = (S.phimTH || {})[p.id]; return `<a class="o-th" href="#/phim/th/${p.id}">${veCanh(p)}<span class="o-chu"><b>${i + 1}. ${esc(p.ten)}</b><small><span class="zh">${esc(p.tenZh)}</span> · ${esc(p.hsk)} · ${esc(p.nhom)}</small>${d && d.best != null ? `<span class="best">Điểm cao nhất: ${d.best}</span>` : ''}</span></a>`; }).join('')}</div>`;
}
function viewPhimTH(id) {
  dungPhimTH();
  const p = PHIM_TH.find(x => x.id === id); if (!p) { location.hash = '#/phim'; return; }
  const ten = ma => p.nv.find(n => n.ma === ma)?.ten || ma;
  let vai = '', diem = {};
  app.innerHTML = `<a class="back" href="#/phim">‹ Phim lồng tiếng</a>
    <h1 class="page" style="font-size:19px"><span class="zh">${esc(p.tenZh)}</span> ${esc(p.ten)} <span class="badge">${esc(p.hsk)}</span></h1>
    <div class="san-khau" id="sk">${veCanh(p)}</div>
    <div class="phu-de" id="pd"><div class="muted">Bấm ▶ để xem phim. Phụ đề hiện ở đây.</div></div>
    <div class="giong-tt" id="gtt"></div>
    <label class="lb" for="vai" style="margin-top:8px">Anh lồng tiếng cho:</label>
    <select id="vai"><option value="">— Chỉ xem phim —</option>${p.nv.filter(n => p.cau.some(c => c[0] === n.ma)).map(n => `<option value="${n.ma}" ${n.ma === 'hao' ? '' : ''}>${esc(n.ten)}</option>`).join('')}</select>
    <div class="row-btn" style="margin:10px 0"><button class="btn" id="phat">▶ Phát từ đầu</button><button class="btn vien" id="dung">⏹ Dừng</button></div>
    <div id="ketQua"></div>
    <div class="meo"><b>💡 Mẹo:</b> ${esc(p.meo)}</div>
    <details class="card"><summary><b>📜 Lời thoại (${p.cau.length} câu)</b></summary>${p.cau.map(([ma, zh, py, vi]) => itemHTML([zh, py, ten(ma) + ': ' + vi], { mic: true, cau: true })).join('')}</details>`;
  const pd = $('#pd'), gtt = $('#gtt');
  const dangNoi = ma => document.querySelectorAll('#sk .nguoi').forEach(g => g.classList.toggle('noi', g.dataset.ma === ma));
  const hienPD = (i, them = '') => { const [ma, zh, py, vi] = p.cau[i]; pd.innerHTML = `<small class="muted">${esc(ten(ma))}</small><div class="zh">${esc(zh)}</div>${S.showPy ? `<div class="py">${esc(py)}</div>` : ''}<div class="vi">${esc(vi)}</div>${them}`; };
  const capNhatGiong = async () => {
    const co = await demAmCo(p);
    if (co === p.cau.length) gtt.innerHTML = `<span class="xanh-chu">🎙 Giọng tự nhiên đã sẵn sàng (${co}/${p.cau.length} câu)</span>`;
    else if (!S.key) gtt.innerHTML = `🔈 Đang dùng giọng máy. Muốn giọng người tự nhiên: dán khóa Gemini trong mục <a href="#/ai">小林 AI</a>.`;
    else { gtt.innerHTML = `🎙 Giọng tự nhiên: ${co}/${p.cau.length} câu <button class="btn vang nho" id="taoG">Tạo giọng tự nhiên</button>`; $('#taoG').onclick = taoG; }
  };
  const taoG = async () => {
    gtt.innerHTML = '⏳ 小林 đang tạo giọng… 0/' + p.cau.length;
    try { await taoGiongPhim(p, (n, tb) => { gtt.innerHTML = `⏳ ${tb || '小林 đang tạo giọng…'} ${n}/${p.cau.length}`; }); toast('Đã có giọng tự nhiên cho phim này'); }
    catch (e) { toast(e.message); gtt.innerHTML = `⚠️ ${esc(e.message)} – câu chưa có giọng sẽ dùng giọng máy.`; setTimeout(capNhatGiong, 4000); return; }
    capNhatGiong();
  };
  const docCau = async (i, phien) => {
    const [ma, zh] = p.cau[i]; const nv = p.nv.find(n => n.ma === ma);
    const blob = await KHO_AM.lay(khoaAm(p, i));
    if (phien !== phienTH) return;
    if (blob) {
      await new Promise(res => { const a = new Audio(URL.createObjectURL(blob)); amDangPhat = a; a.onended = a.onerror = () => { URL.revokeObjectURL(a.src); res(); }; a.play().catch(res); });
    } else if ('speechSynthesis' in window) {
      await new Promise(res => { speechSynthesis.cancel(); const u = taoLoi(zh, { giong: p.nv.indexOf(nv) }); u.pitch = nv.gioi === 'nu' ? 1.2 : 0.85; u.onend = u.onerror = res; speechSynthesis.speak(u); setTimeout(res, 12000); });
    }
  };
  const luotLong = (i, phien) => new Promise(async xong => {
    const [ma, zh] = p.cau[i];
    const nghe1 = async () => {
      hienPD(i, `<div class="long-nhac">🎤 Đến lượt anh! Nói câu này…</div>`); dangNoi(ma);
      if (!SR) { hienPD(i, `<div class="kq">${loiMic('unsupported')}</div>`); return nutLong(); }
      let kq; try { kq = { alts: await nghe() }; } catch (e) { kq = { loi: e }; }
      if (phien !== phienTH) return xong();
      dangNoi(null);
      if (kq.alts) { diem[i] = chamDiem(zh, kq.alts).diem; hienPD(i, `<div class="kq">${ketQuaHTML(zh, kq.alts)}</div>`); }
      else hienPD(i, `<div class="kq">${loiMic(kq.loi)}</div>`);
      nutLong();
    };
    const nutLong = () => {
      pd.insertAdjacentHTML('beforeend', `<div class="row-btn" style="justify-content:center;margin-top:8px"><button class="btn vang nho" id="mau">🔊 Nghe mẫu</button><button class="btn vien nho" id="lai">↺ Nói lại</button><button class="btn nho" id="tiep">▶ Tiếp</button></div>`);
      $('#mau').onclick = async () => { dangNoi(ma); await docCau(i, phienTH); dangNoi(null); };
      $('#lai').onclick = nghe1;
      $('#tiep').onclick = () => xong();
    };
    nghe1();
  });
  const tongKet = () => {
    const ds = Object.values(diem); if (!vai || !ds.length) return;
    const tb = Math.round(ds.reduce((a, b) => a + b, 0) / ds.length);
    S.phimTH = S.phimTH || {}; const cu = S.phimTH[p.id] || {}; if (cu.best == null || tb > cu.best) cu.best = tb; S.phimTH[p.id] = cu; save();
    $('#ketQua').innerHTML = `<div class="card end"><div style="font-size:40px">${tb >= 85 ? '🏆' : tb >= 60 ? '👍' : '💪'}</div><div class="score">${tb}</div>
      <div class="muted">Lồng tiếng vai «${esc(ten(vai))}» · ${ds.length} câu · cao nhất ${cu.best}</div>
      <p>${tb >= 85 ? '太棒了！Lồng tiếng như người bản xứ!' : tb >= 60 ? '不错！Thêm vài lần nữa là thuần thục.' : '加油！Xem phim vài lần rồi lồng lại nhé.'}</p></div>`;
    $('#ketQua').scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
  const phat = async () => {
    dungPhimTH(); const phien = phienTH; diem = {}; $('#ketQua').innerHTML = '';
    for (let i = 0; i < p.cau.length; i++) {
      if (phien !== phienTH) return;
      const ma = p.cau[i][0];
      if (vai && ma === vai) { await luotLong(i, phien); continue; }
      hienPD(i); dangNoi(ma); await docCau(i, phien); dangNoi(null);
      await new Promise(r => setTimeout(r, 380));
    }
    if (phien === phienTH) { pd.innerHTML = '<div class="muted">🎬 Hết phim. Bấm ▶ để xem lại hoặc chọn vai để lồng tiếng.</div>'; tongKet(); }
  };
  $('#vai').onchange = e => { vai = e.target.value; dungPhimTH(); dangNoi(null); $('#ketQua').innerHTML = ''; toast(vai ? `Anh lồng tiếng vai «${ten(vai)}». Bấm ▶ Phát từ đầu.` : 'Chế độ xem phim'); };
  $('#phat').onclick = phat;
  $('#dung').onclick = () => { dungPhimTH(); dangNoi(null); };
  capNhatGiong();
}

/* =====================================================================
   🎬 LỒNG TIẾNG PHIM (YouTube)
   Dán link YouTube công khai → 小林 (Gemini) xem phim, làm phụ đề có thời gian
   → xem phụ đề song ngữ hoặc đóng vai một nhân vật để lồng tiếng, chấm điểm.
   ===================================================================== */
const ytId = u => { u = String(u || '').trim(); const m = u.match(/(?:youtu\.be\/|[?&]v=|shorts\/|embed\/|live\/)([\w-]{11})/); return m ? m[1] : (/^[\w-]{11}$/.test(u) ? u : ''); };
let ytSan = null, phimTimer = null;
function napYT() {
  if (window.YT && YT.Player) return Promise.resolve();
  if (ytSan) return ytSan;
  ytSan = new Promise((res, rej) => {
    window.onYouTubeIframeAPIReady = res;
    const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api';
    s.onerror = () => { ytSan = null; rej(new Error('Không tải được trình phát YouTube. Kiểm tra mạng rồi thử lại.')); };
    document.head.appendChild(s);
  });
  return ytSan;
}
const giayStr = t => { t = Math.max(0, +t || 0); return Math.floor(t / 60) + ':' + (t % 60).toFixed(1).padStart(4, '0'); };
const GOI_Y_TIM = [
  ['Hội thoại hằng ngày', '中文 日常对话 情景 字幕'], ['Gọi đồ ăn, trà sữa', '点外卖 奶茶 中文对话'], ['Đi taxi, gọi xe', '打车 中文口语 对话'],
  ['Công sở, văn phòng', '职场 中文 短剧 对话'], ['Du lịch Trung Quốc', '旅游 中文口语 情景对话'], ['Hội thoại HSK 1–3', 'HSK 情景对话 字幕']
];
const LOI_NHAC_PHIM = `Bạn là trợ lý làm phụ đề lồng tiếng cho người Việt Nam học tiếng Trung giao tiếp (trình độ HSK 1–3).
Hãy xem kỹ video (phần được gửi, tối đa 3 phút đầu) và liệt kê TẤT CẢ lời thoại tiếng Phổ thông theo đúng thứ tự thời gian.
Với mỗi câu ghi:
- "bd", "kt": giây bắt đầu và kết thúc (số thập phân, chính xác theo lúc người nói thật sự mở miệng và dừng nói);
- "ai": người nói, đặt tên ngắn bằng tiếng Việt (vd. "Anh khách", "Cô phục vụ") hoặc tên nhân vật nếu video có; cùng một người luôn dùng cùng một tên;
- "zh": chữ Hán giản thể đúng như người nói nói; "py": pinyin có dấu thanh; "vi": nghĩa tiếng Việt tự nhiên.
Câu dài trên 20 chữ thì tách thành câu ngắn hơn. Bỏ qua nhạc nền và lời không rõ. Không bịa lời không có trong video.
Nếu video không có lời thoại tiếng Trung, để "cau" rỗng và nói lý do trong "ghi_chu".
Chỉ trả về JSON:
{"ten":"tên ngắn cho đoạn phim (tiếng Việt)","trinh_do":"HSK ?","nhan_vat":["…"],"cau":[{"bd":0,"kt":0,"ai":"","zh":"","py":"","vi":""}],"ghi_chu":""}`;

async function lamPhuDe(url, vid) {
  const contents = [{ role: 'user', parts: [
    { fileData: { fileUri: 'https://www.youtube.com/watch?v=' + vid }, videoMetadata: { startOffset: '0s', endOffset: '180s' } },
    { text: 'Làm phụ đề lồng tiếng cho video này theo đúng hướng dẫn.' }
  ] }];
  const t = await goiGemini(contents, LOI_NHAC_PHIM);
  const o = docJSON(t);
  const cau = (Array.isArray(o.cau) ? o.cau : []).map(c => ({ t0: Math.max(0, +c.bd || 0), t1: Math.max(+c.kt || 0, (+c.bd || 0) + 0.8), ai: String(c.ai || 'Người nói'), zh: String(c.zh || ''), py: String(c.py || ''), vi: String(c.vi || '') }))
    .filter(c => /[㐀-鿿]/.test(c.zh)).sort((a, b) => a.t0 - b.t0);
  if (!cau.length) throw new Error(o.ghi_chu ? '小林: ' + o.ghi_chu : 'Không tìm thấy lời thoại tiếng Trung trong 3 phút đầu của video này.');
  return { id: 'p' + Date.now(), vid, url, ten: String(o.ten || 'Phim ' + (S.phim.length + 1)), trinhDo: String(o.trinh_do || ''), cau, best: null, ngay: homNay() };
}

function viewPhim(id) {
  clearInterval(phimTimer);
  if (id) return xemPhim(id);
  const ds = S.phim || [];
  app.innerHTML = biaMuc('phim', 'Lồng tiếng phim', '配音', 'Đóng vai nhân vật, nói thay lời') + theTH() + `
    <h3 class="tieu-muc">▶️ Phim YouTube</h3>
    <div class="card">
      <h3>➕ Thêm phim từ YouTube</h3>
      <p class="muted" style="margin-top:0">Dán link một video YouTube <b>công khai</b> có lời thoại tiếng Trung (nên chọn đoạn 1–3 phút). 小林 sẽ xem phim và làm phụ đề có thời gian để anh lồng tiếng.</p>
      <input type="text" id="link" placeholder="https://www.youtube.com/watch?v=…" autocomplete="off" inputmode="url">
      <button class="btn full" id="lam" style="margin-top:10px">🎬 小林 xem phim & làm phụ đề</button>
      <div id="tt" class="muted" style="margin-top:8px"></div>
      ${S.key ? '' : '<p class="muted">⚠️ Cần khóa Gemini – vào mục <a href="#/ai">小林 AI</a> dán khóa trước.</p>'}
    </div>
    <h3 class="tieu-muc">📼 Phim của anh (${ds.length})</h3>
    ${ds.length ? ds.map(p => `<a class="phim-o" href="#/phim/${p.id}">
        <img src="https://i.ytimg.com/vi/${esc(p.vid)}/mqdefault.jpg" alt="" loading="lazy">
        <span class="ten"><b>${esc(p.ten)}</b><small>${p.cau.length} câu · ${esc([...new Set(p.cau.map(c => c.ai))].join(', '))}${p.trinhDo ? ' · ' + esc(p.trinhDo) : ''}</small>${p.best != null ? `<span class="best">Điểm cao nhất: ${p.best}</span>` : ''}</span></a>`).join('')
      : '<p class="muted">Chưa có phim nào. Dán link ở trên, hoặc tìm phim theo gợi ý bên dưới.</p>'}
    <div class="card"><h3>🔎 Gợi ý tìm phim trên YouTube</h3>
      <p class="muted" style="margin-top:0">Bấm để mở YouTube, chọn video ngắn có phụ đề tiếng Trung, chép link rồi dán vào ô ở trên.</p>
      <div class="chips" style="flex-wrap:wrap">${GOI_Y_TIM.map(([t, q]) => `<a class="chip" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(q)}">${t}</a>`).join('')}</div></div>`;
  $('#lam').onclick = async () => {
    const url = $('#link').value.trim(), vid = ytId(url);
    if (!vid) return toast('Link YouTube chưa đúng');
    if (!S.key) return toast('Cần dán khóa Gemini trong mục 小林 AI trước');
    const b = $('#lam'); b.disabled = true; $('#tt').textContent = '⏳ 小林 đang xem phim và chép lời thoại… (khoảng 20–60 giây)';
    try {
      const p = await lamPhuDe(url, vid);
      S.phim = [p, ...(S.phim || [])]; save();
      toast('Xong phụ đề: ' + p.cau.length + ' câu'); location.hash = '#/phim/' + p.id;
    } catch (e) { $('#tt').textContent = '⚠️ ' + e.message; b.disabled = false; }
  };
}

function xemPhim(id) {
  const p = (S.phim || []).find(x => x.id === id); if (!p) { location.hash = '#/phim'; return; }
  const vai = [...new Set(p.cau.map(c => c.ai))];
  let player = null, vaiChon = '', daLong = {}, diem = {}, dangCho = null;
  app.innerHTML = `<a class="back" href="#/phim">‹ Danh sách phim</a>
    <h1 class="page" style="font-size:19px">🎬 ${esc(p.ten)}</h1>
    <div class="khung-phim"><div id="yt"></div></div>
    <div class="phu-de" id="pd"><div class="muted">Bấm ▶ để xem. Phụ đề hiện ở đây.</div></div>
    <label class="lb" for="vai" style="margin-top:6px">Anh lồng tiếng cho:</label>
    <select id="vai"><option value="">— Chỉ xem phụ đề —</option>${vai.map(v => `<option>${esc(v)}</option>`).join('')}</select>
    <div class="row-btn" style="margin:10px 0"><button class="btn" id="tuDau">▶ Phát từ đầu</button><button class="btn vien" id="dung">⏸ Dừng</button><button class="btn vien nho" id="xoaP" style="color:#777;border-color:#bbb">🗑 Xóa phim</button></div>
    <div id="ketQua"></div>
    <details class="card"><summary><b>📜 Lời thoại (${p.cau.length} câu)</b> – bấm một câu để xem; chỉnh giờ nếu phụ đề lệch</summary><div id="dsCau"></div></details>`;
  const pd = $('#pd');
  const veCau = () => {
    $('#dsCau').innerHTML = p.cau.map((c, i) => `<div class="cau-phim" data-i="${i}">
      <button class="nho-t" data-tua="${i}">${giayStr(c.t0)}</button>
      <div class="txt"><small class="muted">${esc(c.ai)}</small><div class="zh">${esc(c.zh)}</div>${S.showPy ? `<div class="py">${esc(c.py)}</div>` : ''}<div class="vi">${esc(c.vi)}</div></div>
      <span class="chinh"><button data-lui="${i}" title="Sớm hơn 0,5 giây">−½s</button><button data-toi="${i}" title="Muộn hơn 0,5 giây">+½s</button><button data-xoa="${i}" title="Xóa câu">🗑</button></span></div>`).join('');
  };
  veCau();
  $('#dsCau').onclick = e => {
    const g = k => e.target.closest('[data-' + k + ']')?.dataset[k];
    let i;
    if ((i = g('tua')) != null && player) { player.seekTo(Math.max(0, p.cau[i].t0 - 0.3), true); player.playVideo(); }
    else if ((i = g('lui')) != null) { p.cau[i].t0 = Math.max(0, p.cau[i].t0 - 0.5); p.cau[i].t1 -= 0.5; save(); veCau(); }
    else if ((i = g('toi')) != null) { p.cau[i].t0 += 0.5; p.cau[i].t1 += 0.5; save(); veCau(); }
    else if ((i = g('xoa')) != null) { p.cau.splice(i, 1); save(); veCau(); }
  };
  const hienCau = (c, them = '') => { pd.innerHTML = c ? `<small class="muted">${esc(c.ai)}</small><div class="zh">${esc(c.zh)}</div>${S.showPy ? `<div class="py">${esc(c.py)}</div>` : ''}<div class="vi">${esc(c.vi)}</div>${them}` : '<div class="muted">…</div>'; };
  const tongKet = () => {
    const ds = Object.values(diem); if (!vaiChon || !ds.length) return;
    const tb = Math.round(ds.reduce((a, b) => a + b, 0) / ds.length);
    if (p.best == null || tb > p.best) p.best = tb; save();
    $('#ketQua').innerHTML = `<div class="card end"><div style="font-size:40px">${tb >= 85 ? '🏆' : tb >= 60 ? '👍' : '💪'}</div><div class="score">${tb}</div>
      <div class="muted">Điểm lồng tiếng vai «${esc(vaiChon)}» · ${ds.length} câu · cao nhất ${p.best}</div>
      <p>${tb >= 85 ? '太棒了！Lồng tiếng như người bản xứ!' : tb >= 60 ? '不错！Luyện thêm vài lần nữa nhé.' : '加油！Xem phụ đề vài lần rồi lồng lại.'}</p></div>`;
  };
  const xuLyLong = async (i) => {
    const c = p.cau[i]; dangCho = i;
    player.mute();
    hienCau(c, `<div class="long-nhac">🎤 Đến lượt anh! Nói câu này…</div>`);
    if (!SR) { hienCau(c, `<div class="kq">${loiMic('unsupported')}</div>`); player.pauseVideo(); return; }
    let ketqua;
    try { ketqua = { alts: await nghe() }; } catch (e) { ketqua = { loi: e }; }
    if (dangCho !== i) return;
    player.pauseVideo();
    if (ketqua.alts) { const k = chamDiem(c.zh, ketqua.alts); diem[i] = k.diem; hienCau(c, `<div class="kq">${ketQuaHTML(c.zh, ketqua.alts)}</div>`); }
    else hienCau(c, `<div class="kq">${loiMic(ketqua.loi)}</div>`);
    pd.insertAdjacentHTML('beforeend', `<div class="row-btn" style="justify-content:center;margin-top:8px"><button class="btn vang nho" id="nghePM">🔊 Nghe phim gốc</button><button class="btn vien nho" id="longLai">↺ Lồng lại</button><button class="btn nho" id="tiep">▶ Tiếp</button></div>`);
    $('#tiep').onclick = () => { dangCho = null; player.unMute(); player.seekTo(c.t1, true); player.playVideo(); };
    $('#longLai').onclick = () => { dangCho = null; delete daLong[i]; player.seekTo(Math.max(0, c.t0 - 1.2), true); player.unMute(); player.playVideo(); };
    $('#nghePM').onclick = () => { dangCho = 'nghe'; player.unMute(); player.seekTo(Math.max(0, c.t0 - 0.2), true); player.playVideo(); const dung = setInterval(() => { if (player.getCurrentTime() >= c.t1 + 0.2) { player.pauseVideo(); clearInterval(dung); dangCho = i; } }, 150); };
  };
  napYT().then(() => {
    player = new YT.Player('yt', {
      videoId: p.vid, width: '100%', height: '100%',
      playerVars: { playsinline: 1, rel: 0, modestbranding: 1, cc_load_policy: 0 },
      events: {
        onError: e => { pd.innerHTML = `<div class="kq yeu">⚠️ Video này không cho phát nhúng ngoài YouTube (mã ${e.data}). Hãy chọn video khác.</div>`; },
        onStateChange: e => { if (e.data === 0) { tongKet(); daLong = {}; } }
      }
    });
    phimTimer = setInterval(() => {
      if (!player || !player.getCurrentTime || !location.hash.startsWith('#/phim/')) { if (!location.hash.startsWith('#/phim/')) clearInterval(phimTimer); return; }
      if (dangCho != null) { if (typeof dangCho === 'number' && player.getCurrentTime() >= p.cau[dangCho].t1 + 0.1 && player.getPlayerState() === 1) player.pauseVideo(); return; }
      if (player.getPlayerState() !== 1) return;
      const t = player.getCurrentTime();
      const i = p.cau.findIndex(c => t >= c.t0 - 0.05 && t < c.t1 + 0.15);
      if (i < 0) return;
      const c = p.cau[i];
      if (vaiChon && c.ai === vaiChon && !daLong[i]) { daLong[i] = true; xuLyLong(i); return; }
      if (pd.dataset.i !== String(i)) { pd.dataset.i = i; hienCau(c); }
    }, 120);
  }).catch(e => { pd.innerHTML = `<div class="kq yeu">⚠️ ${esc(e.message)}</div>`; });
  $('#vai').onchange = e => { vaiChon = e.target.value; daLong = {}; diem = {}; $('#ketQua').innerHTML = ''; toast(vaiChon ? `Anh lồng tiếng vai «${vaiChon}». Bấm ▶ Phát từ đầu.` : 'Chế độ xem phụ đề'); };
  $('#tuDau').onclick = () => { if (!player || !player.seekTo) return toast('Trình phát đang tải, đợi chút nhé'); dangCho = null; daLong = {}; diem = {}; $('#ketQua').innerHTML = ''; player.unMute(); player.seekTo(0, true); player.playVideo(); };
  $('#dung').onclick = () => { if (player && player.pauseVideo) player.pauseVideo(); };
  $('#xoaP').onclick = () => { if (!$('#xoaP').dataset.ok) { $('#xoaP').dataset.ok = 1; $('#xoaP').textContent = 'Bấm lần nữa để xóa'; return; } S.phim = S.phim.filter(x => x.id !== id); save(); location.hash = '#/phim'; };
}

/* =====================================================================
   PINYIN & THANH ĐIỆU
   ===================================================================== */
function viewPinyin() {
  const tones = [
    ['妈', 'mā', 'Thanh 1 – ngang, cao', 'Giữ giọng cao và đều như hát nốt cao (cao hơn chữ không dấu).'],
    ['麻', 'má', 'Thanh 2 – đi lên', 'Giống dấu sắc tiếng Việt, kéo dài hơn một chút.'],
    ['马', 'mǎ', 'Thanh 3 – xuống thấp rồi lên', 'Gần giống dấu hỏi. Khi nói nhanh thường chỉ hạ thấp giọng.'],
    ['骂', 'mà', 'Thanh 4 – rơi mạnh', 'Từ cao rơi xuống thật nhanh, dứt khoát (giống giọng ra lệnh).']
  ];
  const am = [
    ['zh / ch / sh', 'Uốn lưỡi lên: zh ≈ «tr», ch ≈ «tr» bật hơi, sh ≈ «s» uốn lưỡi', '中 zhōng · 吃 chī · 是 shì'],
    ['z / c / s', 'Lưỡi thẳng: z ≈ «ch» nhẹ, c ≈ «ts» bật hơi, s ≈ «x»', '在 zài · 菜 cài · 四 sì'],
    ['j / q / x', 'Mặt lưỡi chạm ngạc: j ≈ «ch», q ≈ «ch» bật hơi, x ≈ «x» mỏng', '家 jiā · 七 qī · 谢 xiè'],
    ['r', 'Gần «r» uốn lưỡi nhẹ, không rung', '人 rén · 热 rè'],
    ['ü (u có hai chấm)', 'Tròn môi như «u» nhưng lưỡi đọc «i» (≈ «uy» khép)', '女 nǚ · 去 qù'],
    ['b / p, d / t, g / k', 'p, t, k là âm bật hơi mạnh (đặt tờ giấy trước miệng sẽ bay)', '爸 bà · 怕 pà · 大 dà · 他 tā']
  ];
  app.innerHTML = `<a class="back" href="#/">‹ Lộ trình</a>` + biaMuc('pinyin', 'Pinyin & thanh điệu', '拼音') + `
    <div class="card"><h3>4 thanh điệu</h3><p class="muted">Cùng âm «ma» nhưng 4 thanh khác nhau là 4 nghĩa khác nhau. Bấm để nghe, rồi bấm 🎤 nói thử.</p>
    <div class="tones">${tones.map(([zh, py, t, m]) => `<div class="tone" data-wrap><div class="zh">${zh}</div><div class="py">${py}</div><b style="font-size:13px">${t}</b><small>${m}</small>
      <div class="row-btn" style="justify-content:center;margin-top:6px"><button class="say" data-say="${zh}">🔊</button><button class="mic" data-mic="${zh}">🎤</button></div><div class="kq" hidden style="margin-top:6px;text-align:left"></div></div>`).join('')}</div>
    <p class="muted" style="margin-top:10px">Thanh nhẹ: không có dấu, đọc nhẹ và ngắn, ví dụ 吗 ma, 呢 ne, 的 de.</p></div>
    <div class="card"><h3>Biến điệu cần nhớ</h3>
      ${itemHTML(['你好', 'nǐ hǎo → ní hǎo', 'Hai thanh 3 liền nhau: chữ đầu đọc thành thanh 2'])}
      ${itemHTML(['不是', 'bù + shì → bú shì', '不 đứng trước thanh 4 đọc thành thanh 2'])}
      ${itemHTML(['一个', 'yī + gè → yí ge', '一 trước thanh 4 đọc thanh 2; trước thanh 1, 2, 3 đọc thanh 4 (一天 yì tiān)'])}
    </div>
    <div class="card"><h3>Những âm người Việt hay nhầm</h3><table class="am">${am.map(r => `<tr><td>${r[0]}</td><td>${r[1]}<br><span class="zh" style="color:var(--do)">${r[2]}</span></td></tr>`).join('')}</table></div>
    <a class="btn full" href="#/bai/1/tu">Bắt đầu Bài 1 ›</a>`;
}

/* =====================================================================
   CÀI ĐẶT
   ===================================================================== */
function viewCaiDat() {
  napGiong();
  const coGiong = giong.length > 0;
  app.innerHTML = biaMuc('caidat', 'Cài đặt', '设置') + `
    <div class="card">
      <label class="lb" for="rate">Tốc độ đọc: <span id="rv">${S.rate}</span></label>
      <input type="range" id="rate" min="0.5" max="1.2" step="0.05" value="${S.rate}" style="width:100%;accent-color:var(--do)">
      <label class="lb" for="voice">Giọng đọc tiếng Trung</label>
      ${coGiong ? `<select id="voice"><option value="">Tự chọn</option>${giong.map(v => `<option value="${esc(v.name)}" ${v.name === S.voice ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select>`
      : `<p class="muted">⚠️ Chưa thấy giọng tiếng Trung trên máy. Android: Cài đặt → Hệ thống → Ngôn ngữ → Chuyển văn bản thành giọng nói → Công cụ Google → tải «Tiếng Trung (Trung Quốc)». iPhone: Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → Tiếng Trung.</p>`}
      <button class="btn vang nho" style="margin-top:10px" data-say="你好！我们一起学习汉语吧！">🔊 Nghe thử</button>
      <label class="lb"><input type="checkbox" id="py" ${S.showPy ? 'checked' : ''}> Hiện pinyin (tắt đi khi muốn tập nhìn chữ Hán)</label>
    </div>
    <div class="card">
      <label class="lb" for="ten" style="margin-top:0">Lời chào ở trang chủ</label>
      <input type="text" id="ten" maxlength="30" placeholder="Ví dụ: Chào chồng yêu!" value="${esc(S.ten)}">
      <p class="muted" style="margin:6px 0 0">Trang chủ sẽ hiện: «<span id="tenXem">${esc(S.ten)}</span> 加油！»</p>
    </div>
    <div class="card">
      <h3>🔑 Khóa Gemini (trợ lý 小林)</h3>
      <p class="muted">${S.key ? 'Đã lưu khóa: ' + esc(S.key.slice(0, 6)) + '••••' + esc(S.key.slice(-4)) : 'Chưa có khóa.'}</p>
      <input type="password" id="k" placeholder="Dán khóa mới (AIza…)" autocomplete="off">
      <label class="lb" for="model">Mô hình Gemini <small class="muted">(để trống = tự chọn bản mới nhất${S.modelDung ? ', đang dùng: ' + esc(S.modelDung) : ''})</small></label><input type="text" id="model" value="${esc(S.model)}" placeholder="Tự động">
      <div class="row-btn" style="margin-top:10px"><button class="btn nho" id="luuK">Lưu</button>${S.key ? '<button class="btn vien nho" id="xoaK">Xóa khóa</button>' : ''}</div>
    </div>
    <div class="card">
      <h3>📦 Tiến độ học</h3>
      <p class="muted">Tiến độ lưu ngay trên trình duyệt của máy này. Đổi máy thì dùng Sao lưu / Khôi phục.</p>
      <div class="row-btn"><button class="btn vien nho" id="sl">⬇ Sao lưu</button><label class="btn vien nho">⬆ Khôi phục<input type="file" id="kp" accept=".json,application/json" hidden></label><button class="btn vien nho" id="reset" style="color:#555;border-color:#bbb">Học lại từ đầu</button></div>
    </div>
    <p class="muted" style="text-align:center">Tiếng Trung giao tiếp · 每天说中文<br>Nội dung bám theo từ vựng HSK 1–3</p>`;
  $('#rate').oninput = e => { S.rate = +e.target.value; $('#rv').textContent = S.rate; save(); };
  if ($('#voice')) $('#voice').onchange = e => { S.voice = e.target.value; save(); doc('你好'); };
  $('#ten').oninput = e => { S.ten = e.target.value.trim(); $('#tenXem').textContent = S.ten; save(); };
  $('#py').onchange = e => { S.showPy = e.target.checked; save(); };
  $('#luuK').onclick = () => { const v = $('#k').value.trim(); if (v) S.key = v; S.model = $('#model').value.trim(); save(); toast('Đã lưu'); viewCaiDat(); };
  if ($('#xoaK')) $('#xoaK').onclick = () => { S.key = ''; save(); viewCaiDat(); };
  $('#sl').onclick = () => {
    const data = { ...S, key: '' };
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' }));
    a.download = 'tien-do-tieng-trung-' + homNay() + '.json'; a.click(); toast('Đã tải file sao lưu');
  };
  $('#kp').onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    f.text().then(t => { const d = JSON.parse(t); if (!d.days) throw 0; S = Object.assign(MAC_DINH(), d, { key: S.key }); save(); capNhatStreak(); toast('Đã khôi phục tiến độ'); viewCaiDat(); }).catch(() => toast('File không hợp lệ'));
  };
  $('#reset').onclick = () => { if (confirm('Xóa toàn bộ tiến độ và học lại từ đầu?')) { const k = S.key; S = MAC_DINH(); S.key = k; save(); capNhatStreak(); toast('Đã đặt lại'); location.hash = '#/'; } };
}

/* ---------- Khởi động ---------- */
capNhatStreak();
route();
