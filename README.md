# Portfolio Lưu Tín Nghĩa

Trang portfolio một trang tại https://tinnghia22042004.github.io

- `index.html`: toàn bộ nội dung, giao diện và đoạn script mở video (tiếng Việt).
- `public/en/index.html`: bản tiếng Anh, dựng tự động từ `index.html` và bảng dịch `i18n/en.json`. Không sửa tay file này.
- `public/images`: ảnh dự án, ảnh cá nhân, ảnh chia sẻ `og.jpg`. Trang dùng bản `.webp` đã thu nhỏ; ảnh `.jpg` gốc mở khi bấm phóng to.
- `public/fonts`: font Be Vietnam Pro và Press Start 2P, tự lưu để không phụ thuộc Google Fonts.
- `public/images/singo`: video dọc `.mp4` và ảnh bìa `.webp` cùng tên.
- `public/Luu-Tin-Nghia-CV.pdf`, `public/Luu-Tin-Nghia-CV-EN.pdf`: CV tiếng Việt và tiếng Anh, dựng từ `cv/build.mjs`.

## Chạy thử

```sh
bun install
bun run dev        # http://localhost:5173
bun run build      # dựng bản tiếng Anh rồi xuất ra dist/
bun run cv         # dựng lại các file CV PDF (cần Playwright)
bun run en         # dựng lại trang tiếng Anh /en/
```

Nội dung CV nằm ở đầu `cv/build.mjs` (đối tượng `T`, mỗi ngôn ngữ một khối). Script tự báo lỗi nếu CV tràn quá 1 trang.

Sau khi sửa `index.html`, chạy `bun run en`. Nếu script báo còn chữ tiếng Việt chưa dịch, thêm cặp `[tiếng Việt, tiếng Anh]` vào `i18n/en.json` rồi chạy lại.

Mỗi lần push lên `main`, GitHub Actions tự build và đưa trang lên GitHub Pages.
