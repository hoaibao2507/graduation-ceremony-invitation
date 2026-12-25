# 🌾 Đám ra nghề của Anh Ba Lúa

Trang web thiệp mời lễ tốt nghiệp vẽ theo phong cách **màu nước & bút mực nâu ấm**, lấy cảm hứng từ **ruộng lúa & sông nước An Giang**, kết hợp hai ngôi trường:
- **Trường THPT Chu Văn An** (Phú Tân, An Giang)
- **Trường Đại học Công nghệ Kỹ Thuật TP.HCM** (số 1 Võ Văn Ngân, Thủ Đức, TP.HCM)

## ✨ Điểm nổi bật
- **Tranh nền & ảnh chân dung tạm vẽ bằng Nano Banana** theo phong cách màu nước trên giấy cotton vân nổi.
- **Bộ icon, con dấu sáp ong, cành lúa trang trí & sticker tự vẽ độc quyền** (`src/components/BaLuaIcons.tsx`) — hoàn toàn không dùng icon library hay sticker bên ngoài.
- **Giọng văn & cách xưng hô thoải mái, vui vẻ, chung chung** phù hợp gửi tặng mọi lứa tuổi (bạn bè, anh chị, thầy cô, cô chú, đàn em).
- **Hoạt ảnh mở thiệp 3D** sống động, pháo giấy xanh lá – vàng lúa, âm thanh ngũ cung dịu nhẹ (có nút tắt/bật).
- **Cá nhân hóa tên khách bằng URL `searchParams`**:
  - `?to=Chị+Hai` (cũng hỗ trợ `name`, `ten`, `guest`, `khach`)
  - `?msg=Nhớ+mang+máy+ảnh+xịn+nha!` (lời nhắn riêng nhỏ)
- **Công cụ "Tạo link mời theo tên" (chỉ dành cho chủ thiệp):** Khách mở link thường (`/?to=...`) sẽ **không thấy** các nút tạo link hay chọn ảnh thử. Chỉ bạn mở kèm `?admin=balua2027` (hoặc đổi mã qua biến môi trường `VITE_HOST_KEY` trên Vercel) mới mở được hộp thoại tạo link đơn / hàng loạt.
- **Đồng hồ đếm ngược** đến `11h00 ngày 09/01/2027`, nút sao chép địa chỉ và **Google Maps nhúng trực tiếp**.

## 📸 Cách thay ảnh chân dung thật của bạn
Hiện tại web đang dùng tranh chân dung màu nước tạm (`public/anh-ba-lua-temp.jpg`). Khi có ảnh thật, bạn chỉ cần:
1. Chép ảnh vào thư mục `public/` và đặt tên là **`anh-ba-lua.jpg`** (hoặc đổi đường dẫn `portraitSrc` trong `src/config/eventConfig.ts`).
2. Reload trang là ảnh thật sẽ tự động hiển thị!

## 🖼️ Ảnh thumbnail động khi dán link lên Zalo / Messenger (OG Image)
- Khi dán link có `?to=Tên+Khách` lên **Zalo, Messenger, Facebook, Telegram**, `middleware.js` sẽ tự gắn thẻ `og:image` trỏ tới `/api/og?to=...`.
- Endpoint [api/og.js](file:///g:/dam-ra-nghe-anh-ba-lua/api/og.js) (chạy trên **Vercel Edge**) tự vẽ ảnh PNG `1200×630` với tranh nền Phú Tân, ảnh chân dung của bạn và **đúng tên người được mời** (hỗ trợ đủ dấu tiếng Việt).
- Đồng thời có sẵn ảnh mặc định [public/og-image.png](file:///g:/dam-ra-nghe-anh-ba-lua/public/og-image.png) cho trường hợp host tĩnh hoặc chưa có `?to=`.
- **Cách kích hoạt online:** Deploy project thẳng lên **Vercel** (miễn phí, chọn framework `Vite` — Vercel tự nhận `api/og.js`, `middleware.js` và `vercel.json`).

## 🚀 Chạy project
```bash
npm install
npm run dev
```

Build bản deploy:
```bash
npm run build
```
