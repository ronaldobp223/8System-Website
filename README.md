# 8SYSTEM Official Website

Website giới thiệu chính thức và trung tâm phân phối bộ cài Windows cho **8SYSTEM** (Sàn đấu giá trực tuyến thời gian thực — Nhóm 8).

> **Kiến trúc phân phối an toàn:** Repository công khai này chỉ chứa mã nguồn website tĩnh (React + TypeScript + Vite + Tailwind CSS + Three.js + Framer Motion + GSAP + Lenis), tài nguyên thương hiệu công khai và bản phát hành bộ cài Windows trên **GitHub Releases**. Mã nguồn ứng dụng chính của 8System được giữ **riêng tư**.

## Công nghệ sử dụng

- **React 19 + TypeScript + Vite 6** (`base: "./"`, tương thích GitHub Pages)
- **Tailwind CSS v4** — Design System `#03050B`, `#0C101B`, `#2563EB`, `#7C3AED`, `#22D3EE`
- **Three.js (lazy-loaded)** — Lõi năng lượng 3D số 8 / vô cực + vòng quỹ đạo + hạt năng lượng (tự động giảm tải trên thiết bị yếu / `prefers-reduced-motion`)
- **Framer Motion + GSAP ScrollTrigger + Lenis Smooth Scroll**
- **Lucide Icons** + hình ảnh WebP nén từ giao diện JavaFX thực tế

## Phát triển cục bộ

```bash
npm ci
npm run dev
```

Build production:

```bash
npm run build
npm run preview
```

## Quy trình phát hành phiên bản mới (Semantic Versioning)

1. Cập nhật phiên bản trong `pom.xml` ở repository mã nguồn riêng tư (ví dụ `1.0.1`).
2. Chạy script build trên Windows:
   ```powershell
   .\packaging\build-release.ps1 `
     -EndpointUrl "https://<USERNAME>.github.io/8System-Website/api/server.json" `
     -AppUrl "https://<USERNAME>.github.io/8System-Website/"
   ```
3. Đẩy `8System-Setup-v1.0.1.exe` và `8System-Setup-v1.0.1.exe.sha256` lên **GitHub Releases** của repository `8System-Website` với tag `v1.0.1`.
4. Workflow `.github/workflows/update-release.yml` tự động cập nhật `public/release.json` và `.github/workflows/pages.yml` tự động build + triển khai lên GitHub Pages.
