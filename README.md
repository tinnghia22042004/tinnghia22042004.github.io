# Portfolio Lưu Tín Nghĩa

Trang portfolio một trang tại https://tinnghia22042004.github.io

- `index.html`: toàn bộ nội dung, giao diện và đoạn script mở video.
- `public/images`: ảnh dự án, ảnh cá nhân, ảnh chia sẻ `og.jpg`.
- `public/images/singo`: video dọc `.mp4` và ảnh bìa `.jpg` cùng tên.
- `public/Luu-Tin-Nghia-CV.pdf`, `public/Luu-Tin-Nghia-CV-EN.pdf`: CV tiếng Việt và tiếng Anh, dựng từ `cv/build.mjs`.

## Chạy thử

```sh
bun install
bun run dev        # http://localhost:5173
bun run build      # xuất ra dist/
bun run cv         # dựng lại 2 file CV PDF (cần Playwright)
```

Nội dung CV nằm ở đầu `cv/build.mjs` (đối tượng `T`, mỗi ngôn ngữ một khối). Script tự báo lỗi nếu CV tràn quá 1 trang.

Mỗi lần push lên `main`, GitHub Actions tự build và đưa trang lên GitHub Pages.
