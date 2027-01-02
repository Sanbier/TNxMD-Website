# HƯỚNG DẪN BÀN GIAO & VẬN HÀNH DỰ ÁN TNxMD-Website (CHO NGƯỜI MỚI & AI AGENT)

> **Dành cho AI Coding Agent (Antigravity / Cursor / Claude Code / Windsurf / Copilot):**
> Hãy đọc kỹ toàn bộ file này trước khi thao tác. Dự án là web tĩnh Next.js 15 + TypeScript + Tailwind CSS (App Router), không có database, không cần `.env`. Sau mỗi lần chỉnh sửa, **bắt buộc** chạy `npm run build` để kiểm tra biên dịch thành công trước khi `git push origin main`.

---

## 1. Tổng quan công nghệ & Website thật

- **Website đang chạy:** `https://tnxmd.io.vn`
- **Stack:** Next.js `15.1.7` (App Router, SSG), React `19`, TypeScript `5.7`, Tailwind CSS `3.4`, Lucide Icons.
- **Yêu cầu máy phát triển:** Node.js `20+`, Git.
- **Cơ chế Deploy (Cách A — Deploy Hook, KHÔNG đụng DNS):**
  - Project Vercel hiện tại đang gắn cố định domain `tnxmd.io.vn` và được nối tới **repo GitHub mới của bạn**.
  - Repo này đã có sẵn workflow `.github/workflows/deploy.yml`.
  - Mỗi lần bạn `git push origin main`, GitHub Actions tự động gọi Secret `VERCEL_DEPLOY_HOOK_URL` → Vercel kéo code mới từ repo của bạn, chạy `npm run build`, và cập nhật trực tiếp lên `https://tnxmd.io.vn` trong **30–60 giây**.

---

## 2. Thiết lập ban đầu (Chạy đúng 1 lần duy nhất)

### Bước 1: Cài đặt & chạy thử local
```bash
npm install
npm run dev
```
Mở `http://localhost:3000` để xem trực tiếp (sửa tới đâu web tự reload tới đó).

### Bước 2: Đẩy source lên repo GitHub mới của bạn
1. Tạo 1 repository mới trên tài khoản GitHub của bạn (ví dụ: `TNxMD-Website`).
   - Nên để **Public** (hoặc nếu để **Private**, hãy mời tài khoản chủ Vercel vào làm Collaborator quyền **Read** để Vercel kéo code được).
2. Trong thư mục dự án đã giải nén, chạy:
```bash
git init -b main
git add .
git commit -m "init: TNxMD Website"
git remote add origin <URL_REPO_GITHUB_CUA_BAN>
git push -u origin main
```

### Bước 3: Báo link repo & nhận link `Deploy Hook` từ người bàn giao
1. Gửi đường dẫn repo GitHub mới của bạn cho người bàn giao để họ nối vào Project Vercel (Settings → Git → Connect) và tạo cho bạn 1 link **Deploy Hook** (dạng `https://api.vercel.com/v1/integrations/deploy/...`).
2. Vào repo GitHub của bạn:
   - **Settings** → **Secrets and variables** → **Actions** → **New repository secret**
   - **Name:** `VERCEL_DEPLOY_HOOK_URL` *(ghi chính xác từng ký tự)*
   - **Secret:** dán link Deploy Hook vừa nhận → bấm **Add secret**.
3. Test thử: Vào tab **Actions** trên GitHub → chọn **Trigger Vercel Production Deploy** → bấm **Run workflow** (hoặc `git push` 1 sửa đổi nhỏ lên `main`). Chờ 30–60 giây rồi F5 `https://tnxmd.io.vn` là thấy cập nhật!

---

## 3. Bản đồ cấu trúc mã nguồn (Sửa gì ở đâu?)

### A. Dữ liệu nội dung (sửa thường xuyên nhất)
- `src/data/games.ts`: Toàn bộ danh sách game hiển thị trên web (tên, `slug`, mô tả ngắn/dài, phiên bản `version`, ảnh `coverImage` / `bannerImage` / `gallery`, tính năng `features`, trạng thái `status`, cấu hình máy, `isHot`, `tags`, `contactUrl`...).
- **Video gameplay (tuỳ chọn):** đặt file `.mp4` (H.264/AAC, `+faststart`) và ảnh poster `.jpg` vào `public/videos/`, sau đó thêm `videoUrl` + `videoPoster` (đường dẫn dạng `/videos/...`) vào object game tương ứng trong `src/data/games.ts`. Trang chi tiết sẽ tự hiển thị mục **“Video Trải Nghiệm”**; game không có 2 trường này sẽ không hiện mục video.
- **Game không có trên App Store (sideload):** có thể bỏ trống `rating` (UI tự ẩn điểm sao / aggregateRating), đặt `contactUrl` là trang tải chính thức và thêm `contactLabel: "Tải Game"` để nút CTA hiển thị “Tải Game” thay vì “AppStore”. Ảnh local (icon/banner) đặt trong `public/images/<slug>/` và dùng đường dẫn `/images/<slug>/...` trong `coverImage` / `bannerImage` / `gallery`.
- **Game Nổi Bật (Hero Top 6):** danh sách 6 game hiển thị ở Hero “Top 6 Siêu Phẩm HOT” nằm trong `TOP_6_HERO_CONFIG` (cuối `src/data/games.ts`); thứ tự trong mảng là thứ tự hiển thị. Các game trong Hero cần `isHot: true` + `status: "HOT"`; game ngoài danh sách không nên để `status: "HOT"`.
- `src/types/game.ts`: Định nghĩa kiểu TypeScript cho `Game`, `Platform` (`"iOS" | "iPadOS"`), `GameStatus` (`"Đang Hoạt Động" | "Mới Cập Nhật" | "Nổi Bật" | "HOT" | "Bảo Trì"`), `GameCategory`, `ContactChannels`.
- `src/config/contacts.ts`: Link liên hệ mặc định (`telegram`, `zalo`, `managerTelegram`).
- `public/logo.png`, `src/app/icon.png`, `src/app/apple-icon.png`: Logo và icon trình duyệt.

### B. Giao diện & Trang
- `src/app/layout.tsx`: Font chữ (`Be Vietnam Pro`, `Orbitron`, `JetBrains Mono`), SEO metadata (`title`, `description`, `openGraph`), khung trang tổng.
- `src/app/globals.css`: Toàn bộ theme Dark Tech Smoked Liquid Glass (màu nền `#030407`, hiệu ứng kính `.glass-*`, animation).
- `src/app/page.tsx`: Trang chủ.
- `src/app/game/[slug]/page.tsx` & `GameDetailClient.tsx`: Trang chi tiết từng tựa game (tự sinh tĩnh SSG theo `slug` trong `src/data/games.ts`).
- `src/components/`:
  - `BrandLockup.tsx`: Logo + chữ `TNxMD • IO.VN` + dòng `Nền Tảng Gaming Cao Cấp`.
  - `Header.tsx`, `Footer.tsx`, `MobileBottomDock.tsx`: Thanh điều hướng desktop/mobile & chân trang.
  - `Hero.tsx`: Banner nổi bật đầu trang (Top 6 game `isHot: true`).
  - `CatalogSection.tsx`, `GameCard.tsx`: Bộ lọc danh mục, thanh tìm kiếm và danh sách thẻ game.
  - `ContactModal.tsx`, `SocialLinks.tsx`: Popup chọn kênh liên hệ Telegram / Zalo / Manager.
  - `ImageLightbox.tsx`, `Badge.tsx`, `Toast.tsx`, `ScrollToTopButton.tsx`: Thành phần giao diện phụ trợ.

### C. Cấu hình quan trọng cần nhớ khi sửa
- **Video intro toàn trang:** component `src/components/IntroVideoGate.tsx` (gắn trong `src/app/layout.tsx`) tự phát `/videos/tnxmd-intro.mp4` mỗi lần tải trang, hiện nút **“Bỏ qua video”** sau 5 giây (`SKIP_AFTER_SECONDS`), và không lặp lại khi điều hướng giữa các trang nội bộ. Muốn đổi video: ghi đè `public/videos/tnxmd-intro.mp4` (H.264/AAC, `+faststart`) + poster `public/videos/tnxmd-intro-poster.jpg`.
- **Ảnh ngoài (External Images):** File `next.config.ts` hiện chỉ cho phép `images.remotePatterns` từ `**.mzstatic.com`.
  - Khi thêm ảnh game mới:
    1. Cách tốt nhất: đặt ảnh vào thư mục `public/images/...` rồi dùng đường dẫn `/images/...`, **HOẶC**
    2. Nếu dùng link ảnh từ domain ngoài khác (VD: `i.imgur.com`, `cdn...`), **bắt buộc** phải thêm hostname đó vào `images.remotePatterns` trong `next.config.ts`, nếu không Next.js sẽ báo lỗi runtime khi tải ảnh!
- **Tiếng Việt in hoa (`uppercase`):** Không dùng `leading-none` đi chung với `truncate` (`overflow-hidden`) cho chữ tiếng Việt IN HOA có dấu ghép (`Ề`, `Ả`, `Ấ`), vì sẽ bị xén mất dấu trên đầu. Dùng `leading-[1.5]` trở lên và thêm `pt-[2px]`.

---

## 4. Quy trình chuẩn mỗi lần chỉnh sửa (AI Agent tuân thủ 100%)

1. Sửa code theo yêu cầu trong `src/`.
2. Chạy kiểm tra build production (không bỏ qua bước này):
   ```bash
   npm run build
   ```
3. Đảm bảo build pass 100% không lỗi TypeScript/Next.js.
4. Commit và đẩy lên nhánh `main`:
   ```bash
   git add -A
   git commit -m "mô tả ngắn gọn nội dung sửa"
   git push origin main
   ```
5. GitHub Actions `.github/workflows/deploy.yml` sẽ tự kích hoạt Deploy Hook → chờ **30–60 giây** kiểm tra trên `https://tnxmd.io.vn`.
