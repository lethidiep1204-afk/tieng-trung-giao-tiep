# App "Tiếng Trung giao tiếp – 每天说中文"

App tự học tiếng Trung giao tiếp trên điện thoại: lộ trình 90 ngày (30 bài × 3 ngày, kèm 660 từ HSK 1–3 chia đều mỗi ngày), kho từ HSK 1–5 (1.320 từ), nghe phát âm, luyện nói có chấm điểm, thẻ từ, 5 trò chơi ôn tập, trợ lý AI Gemini đóng vai để luyện hội thoại.

## Các tệp trong thư mục
| Tệp | Dùng để |
|---|---|
| index.html | Trang chính của app |
| style.css | Màu sắc, giao diện (đỏ – vàng) |
| app.js | Phần chạy app (không cần sửa) |
| data.js | **Nội dung 30 bài học**, chương, hình nền từng mục (ANH_MUC) – sửa / thêm bài ở đây |
| hsk.js | **Kho từ HSK 1–5** – thêm từ vào đúng cấp |
| phim-tinh-huong.js | **Kịch bản 12 phim tình huống** (nhân vật, giọng, lời thoại) – sửa lời hoặc thêm phim theo mẫu |
| img/ | 4 hình nền cổ phong (mỗi cảnh 2 bản: `-doc` cho điện thoại, `-ngang` cho máy tính) |
| manifest.json, icon-192.png, icon-512.png, icon.svg | Biểu tượng khi thêm app ra màn hình chính |

## 1. Đăng lên GitHub Pages (miễn phí)
1. Vào github.com, đăng nhập tài khoản **lethidiep1204-afk**.
2. Bấm **+** (góc trên phải) → **New repository** → tên kho: `tieng-trung-giao-tiep` → chọn **Public** → **Create repository**.
3. Bấm **uploading an existing file** → kéo thả **tất cả các tệp và thư mục `img`** (mở thư mục app rồi chọn hết bên trong, không kéo cả thư mục ngoài cùng) → **Commit changes**.
4. Vào **Settings** → **Pages** → mục *Branch* chọn **main** và **/(root)** → **Save**.
5. Đợi 1–2 phút, địa chỉ app là: `https://lethidiep1204-afk.github.io/tieng-trung-giao-tiep/`

## 2. Cài lên điện thoại của anh
- **Android (Chrome):** mở địa chỉ trên → bấm dấu ⋮ → **Thêm vào màn hình chính**.
- **iPhone (Safari):** mở địa chỉ → bấm nút Chia sẻ → **Thêm vào MH chính**.
- Lần đầu bấm 🎤 trình duyệt sẽ hỏi quyền micro → chọn **Cho phép**.
- Nếu bấm 🔊 không có tiếng: vào *Cài đặt* trong app, làm theo hướng dẫn tải giọng tiếng Trung.

## 3. Trợ lý ảo 小林 (Tiểu Lâm)
**Bật một lần:** mở https://aistudio.google.com/apikey , đăng nhập Gmail → **Create API key** → chép khóa (bắt đầu bằng `AIza…`) → trong app vào **Luyện AI** → dán khóa → **Lưu khóa**. Khóa chỉ lưu trên điện thoại đó, không nằm trong mã nguồn.

- **🎭 Đóng vai luyện nói:** chọn tình huống (Bài hôm nay, Tán gẫu, Nhà hàng, Mua sắm, Khách sạn, Taxi, Sân bay, Gặp đối tác, Gọi điện hẹn, Luyện HSK nói). 小林 biết anh đã học những bài nào và ưu tiên dùng từ đã học.
- **🎧 Rảnh tay:** tích ô này, 小林 nói xong app tự bật micro nghe anh trả lời rồi tự gửi – nói chuyện liên tục không cần bấm.
- **🏁 Kết thúc & nhận xét:** chấm điểm buổi luyện, chỉ câu cần sửa, gợi ý từ nên học thêm.
- **❓ Hỏi đáp:** hỏi bằng tiếng Việt (gõ hoặc bấm 🎤 nói tiếng Việt): dịch câu, cách nói lịch sự, ngữ pháp, văn hóa giao tiếp.
- App tự chọn bản Gemini mới nhất còn chạy (dòng 3.x). Nếu Google đổi tên mô hình, vào *Cài đặt* để trống ô «Mô hình Gemini».

## 4. Cách tự thêm bài mới
1. Mở `data.js` (trên GitHub bấm vào tệp → biểu tượng bút chì ✏️).
2. Chép nguyên một khối bài từ `{` đến `},` → dán xuống cuối danh sách (trước dòng `];`).
3. Sửa `id` thành số tiếp theo (21, 22…), sửa tên bài, từ, câu, hội thoại theo mẫu:
   - Từ / câu: `["chữ Hán", "pinyin", "nghĩa tiếng Việt"],`
   - Hội thoại: `["Người nói", "chữ Hán", "pinyin", "nghĩa"],`
4. Bấm **Commit changes**. Lộ trình tự tăng thêm 3 ngày cho mỗi bài mới.

## 5. Lưu ý
- Tiến độ học lưu trên trình duyệt của máy. Đổi máy: *Cài đặt → Sao lưu* rồi *Khôi phục* trên máy mới.
- Luyện nói và AI cần có mạng Internet.

## 6. Đổi ảnh / lời chào
- Hình nền các mục (Thẻ từ, Trò chơi, 小林, Cài đặt, Pinyin, HSK 1–5): sửa bảng `ANH_MUC` trong `data.js`.
- Hình nền theo chương: Chương 1 Hồ sen · Chương 2 Trúc xanh · Chương 3 Thu Trường Thành · Chương 4 Trăng Giang Nam · Chương 5–7 xoay vòng cả 4 cảnh. Trong bài học, ảnh của chương hiện mờ phía sau.
- Muốn thay ảnh: giữ đúng tên tệp (vd. `ho-sen-doc.webp`, `ho-sen-ngang.webp`) rồi tải đè lên trong thư mục `img` trên GitHub.
- Lời chào «Chào chồng yêu!» sửa được trong app: *Cài đặt → Lời chào ở trang chủ*.

## 7. 🎬 Lồng tiếng phim (YouTube)
- Vào **Trò chơi → Lồng tiếng phim** (hoặc ô «Lồng tiếng phim» ở trang chủ).
- Dán link một video YouTube **công khai**, có lời thoại tiếng Trung, nên dài 1–3 phút → bấm «小林 xem phim & làm phụ đề». 小林 (Gemini) chỉ xem 3 phút đầu; gói miễn phí xem được tối đa 8 tiếng video mỗi ngày.
- Chọn nhân vật muốn lồng tiếng → «▶ Phát từ đầu». Đến lời của nhân vật đó, phim tự tắt tiếng, anh nói vào micro, app chấm điểm; bấm «Nghe phim gốc», «Lồng lại» hoặc «Tiếp».
- Phụ đề lệch giờ: mở «Lời thoại», bấm −½s / +½s ở câu bị lệch; câu sai thì bấm 🗑 để xóa.
- Một số video bị chủ kênh chặn phát ngoài YouTube – khi đó chọn video khác.

## 8. 🎭 12 phim tình huống (hoạt hình + giọng tự nhiên)
- Trong mục **Lồng tiếng phim**, phần trên là 12 phim tình huống đời sống (trà sữa, hàng xóm, gọi xe Didi, trả giá ở chợ, ăn lẩu, vé tàu cao tốc, gặp đối tác, hẹn lịch qua điện thoại, sửa điện thoại, khách sạn, bánh sinh nhật cho con, mời đối tác ăn tối), xếp từ HSK 1 đến HSK 3.
- Mở phim → bấm **«Tạo giọng tự nhiên»** một lần: 小林 dùng Gemini tạo giọng người thật cho từng nhân vật, lưu ngay trong điện thoại (lần sau không tạo lại, xem không cần mạng cho phần giọng). Chưa có khóa hoặc hết lượt miễn phí thì app tự dùng giọng máy của điện thoại.
- Chọn vai (thường là «Anh Hảo») → ▶ Phát từ đầu: đến lời của vai đó, anh nói vào micro, app chấm điểm; có «Nghe mẫu», «Nói lại», «Tiếp». Hết phim có điểm trung bình và điểm cao nhất.
- Thêm phim mới: mở `phim-tinh-huong.js`, chép một khối phim, sửa id, tên, bối cảnh (quay, hanh-lang, xe, cho, ban-an, van-phong), nhân vật và lời thoại.
