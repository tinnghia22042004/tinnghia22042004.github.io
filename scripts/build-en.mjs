// Dựng bản tiếng Anh của portfolio: public/en/index.html, từ index.html (tiếng Việt) và bảng dịch i18n/en.json.
// Chạy: node scripts/build-en.mjs   (sau mỗi lần sửa index.html, rồi bổ sung bảng dịch nếu script báo còn chữ Việt)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const here = (p) => fileURLToPath(new URL(p, import.meta.url))
let html = readFileSync(here('../index.html'), 'utf8')
const pairs = JSON.parse(readFileSync(here('../i18n/en.json'), 'utf8'))

// Thay chuỗi dài trước để cụm ngắn ("Dự án") không cắt vào cụm dài ("Dự án nổi bật").
const unused = []
for (const [vi, en] of [...pairs].sort((a, b) => b[0].length - a[0].length)) {
  if (!html.includes(vi)) { unused.push(vi); continue }
  html = html.split(vi).join(en)
}

// Tên riêng được giữ nguyên dấu trong bản tiếng Anh.
const NAMES = ['Lưu Tín Nghĩa', 'Tín Nghĩa', 'Lưu Tín', 'Nghĩa', 'Phan Thành Chí', 'Phan Thành', 'Khúc Hát Bình Minh', 'Khắc Xuân',
  'Về Nhà', '18 độ Xuân', 'Nguyễn Hữu Cầu', 'Đầm Sen', 'Chấm Phẩy', 'Xứ Nắng', 'H’Mông', 'Tết']
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i
let check = html.replace(/<style[\s\S]*?<\/style>/g, '').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')
for (const n of NAMES) check = check.split(n).join('')
const left = [...new Set(check.split('\n').filter((l) => VI.test(l)).map((l) => l.trim().slice(0, 160)))]

mkdirSync(here('../public/en'), { recursive: true })
writeFileSync(here('../public/en/index.html'), html)
console.log('public/en/index.html')
if (unused.length) console.log('Cụm trong bảng dịch không còn trong index.html:\n  ' + unused.join('\n  '))
if (left.length) { console.log('Còn chữ tiếng Việt chưa dịch:\n  ' + left.join('\n  ')); process.exitCode = 1 }
