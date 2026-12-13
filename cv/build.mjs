// Dựng CV tiếng Việt và tiếng Anh (A4, 1 trang) theo theme galaxy + pixel 8-bit của portfolio.
// Chạy: node cv/build.mjs   → cv/cv-vi.html, cv/cv-en.html, public/Luu-Tin-Nghia-CV.pdf, public/Luu-Tin-Nghia-CV-EN.pdf
// Cần Playwright và qrcode (đã có sẵn trong môi trường; máy khác: npm i -D playwright && npx playwright install chromium).
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const QRCode = require('qrcode')

const here = (p) => fileURLToPath(new URL(p, import.meta.url))
const S = JSON.parse(readFileSync(here('./sprites.json'), 'utf8'))
const photo = 'data:image/jpeg;base64,' + readFileSync(here('../public/images/bac-tu.jpg')).toString('base64')

const px = (n, cls = '') => `<svg class="px ${cls}" viewBox="0 0 ${S[n].w} ${S[n].h}" aria-hidden="true">${S[n].body}</svg>`
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')

const SITE = 'tinnghia22042004.github.io'
const EMAIL = 'tinnghia.work@gmail.com'
const PHONE = '0964 317 356'

const QR_URL = `https://${SITE}/#du-an`
const qrSvg = () => {
  const m = QRCode.create(QR_URL, { errorCorrectionLevel: 'M' }).modules
  const n = m.size, q = 2
  let d = ''
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (m.get(x, y)) d += `M${x + q} ${y + q}h1v1h-1z`
  return `<svg class="qr" viewBox="0 0 ${n + q * 2} ${n + q * 2}" shape-rendering="crispEdges" aria-label="QR ${SITE}"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#07070f"/></svg>`
}

const T = {
  vi: {
    lang: 'vi', file: 'Luu-Tin-Nghia-CV.pdf', title: 'CV Lưu Tín Nghĩa',
    role: 'Content Creator · Social Media & Video',
    pitch: 'Tôi làm content **trọn vòng**: tự viết kịch bản, tự quay, tự dựng và theo dõi kênh sau khi đăng. Hai năm ở agency và sự kiện giúp tôi quen nhịp làm cho nhiều thương hiệu cùng lúc mà vẫn giữ đúng ý tưởng ban đầu.',
    h: { contact: 'Liên hệ', scan: 'Xem tác phẩm', ach: 'Thành tích mở khoá', tools: 'Công cụ', flow: 'Quy trình · 1 người, 5 bước', why: 'Vì sao chọn tôi', work: 'Kinh nghiệm làm việc', edu: 'Học vấn', extra: 'Hoạt động ngoại khoá' },
    portfolio: 'Portfolio',
    scan: ['Quét để xem', '46 video, ảnh và thiết kế thật'],
    flow: [['01', 'Ý tưởng', '15+', 'thương hiệu'], ['02', 'Kịch bản', '240+', 'kịch bản · 49 bài PR SEO'], ['03', 'Quay', '130+', 'video'], ['04', 'Dựng', '12+', 'video hậu kỳ AI'], ['05', 'Đăng & đo', '341K', 'lượt xem cao nhất']],
    why: [
      ['camera', 'Không rơi ý giữa các khâu', 'Kịch bản, quay, dựng do một người làm, nên bản cuối giữ đúng tinh thần bản nháp.'],
      ['coin', 'Làm vì kết quả', 'Vận hành kênh thật cho SINGO, ShopCare và CEO Phan Thành; có video vượt 100.000 lượt xem.'],
      ['heart', 'Vững cả hậu trường sự kiện', 'Điều phối âm thanh, ánh sáng, hình ảnh và đội 10 người cho hội trại có nghệ sĩ khách mời.'],
    ],
    ach: [['104K', 'lượt xem · video SINGO'], ['15K+', 'lượt xem trong 1 tháng · kênh TikTok CEO'], ['x10', 'đội Audiovisual do tôi quản lý'], ['ART', 'Visual cho ca sĩ Yuno BigBoi'], ['50%', 'Học bổng Tài năng toàn khoá']],
    tools: ['Premiere Pro', 'CapCut', 'Canva', 'Notion', 'Remotion', 'OBS Studio'],
    work: [
      { org: 'SINGO Agency', role: 'Media Executive', time: '09/2025 – 11/2026', items: [
        '**Video & AI:** quay, dựng 130+ video TikTok, Shopee cho 15+ thương hiệu; đưa AI vào hậu kỳ 12+ video thương mại.',
        '**Vận hành kênh SINGO & ShopCare:** video cao nhất 104.000 và 341.000 lượt xem.',
        '**Kịch bản & PR:** 240+ kịch bản đa nền tảng, 49 bài PR chuẩn SEO cho hồ sơ xác minh tích xanh của doanh nghiệp.',
        '**Điều phối & thiết kế:** duyệt nội dung với khách trên Notion; key visual và kỹ thuật cho Mega Live 12/12.',
      ] },
      { org: 'Công ty Tư vấn Thiết kế & Xây dựng Phan Thành', role: 'Thực tập sinh Personal Branding', time: '05 – 07/2025', items: [
        'Nghiên cứu khán giả, viết proposal personal branding cho CEO; dựng slide thuyết trình BNI.',
        'Sản xuất 10+ video TikTok cho CEO, đạt 15.000+ lượt xem trong 1 tháng.',
      ] },
    ],
    edu: { org: 'Đại học Văn Lang', time: '2022 – 2026', line: 'Cử nhân Quan hệ công chúng · GPA 3,53/4,0', certs: 'Chứng chỉ: Google – Foundations of Project Management · VSTEP B2 (2024)' },
    extra: [
      { org: 'Khúc Hát Bình Minh', role: 'Phó ban Sản xuất', time: '06 – 09/2024', items: [
        'Hậu kỳ khoảng 200 ảnh, sản xuất 10+ video; ghi hình chương trình Đi bộ đồng hành vì nạn nhân chất độc da cam/dioxin tại Đầm Sen (04/08/2024).' ] },
      { org: 'Trại Xuân THPT Nguyễn Hữu Cầu', role: 'Phó ban Audiovisual (Khắc Xuân 2023) · Nhiếp ảnh 2019 – 2021', sub: 'Hội trại truyền thống hằng năm, 3 – 4 tháng chuẩn bị mỗi mùa', time: '2019 – 2023', items: [
        '**Khắc Xuân 2023:** điều phối ánh sáng, hình ảnh, âm thanh; lập kịch bản kỹ thuật; quản lý team 10 người; thiết kế visual cho ca sĩ Yuno BigBoi.',
        '**Nhiếp ảnh Về Nhà (2019 – 2020), 18 độ Xuân (2021);** mùa 2021 có HIEUTHUHAI và GERDNANG.' ] },
    ],
    foot: 'CV này là bản tóm tắt. Video, ảnh và thiết kế đầy đủ ở',
  },
  en: {
    lang: 'en', file: 'Luu-Tin-Nghia-CV-EN.pdf', title: 'CV Luu Tin Nghia',
    role: 'Content Creator · Social Media & Video',
    pitch: 'I make content **end to end**: I write the script, shoot, edit and track the channel after posting. Two years in an agency and on live events taught me to handle many brands at once without losing the original idea.',
    h: { contact: 'Contact', scan: 'See the work', ach: 'Achievements unlocked', tools: 'Tools', flow: 'My workflow · 1 person, 5 steps', why: 'Why hire me', work: 'Work experience', edu: 'Education', extra: 'Extracurricular activities' },
    portfolio: 'Portfolio',
    scan: ['Scan to watch', '46 real videos, photos and designs'],
    flow: [['01', 'Idea', '15+', 'brands'], ['02', 'Script', '240+', 'scripts · 49 SEO PR articles'], ['03', 'Shoot', '130+', 'videos'], ['04', 'Edit', '12+', 'AI post-produced'], ['05', 'Post & track', '341K', 'top video views']],
    why: [
      ['camera', 'No idea lost between steps', 'Script, shoot and edit by one person, so the final cut stays true to the draft.'],
      ['coin', 'Built for results', 'Ran real channels for SINGO, ShopCare and a CEO; two videos passed 100K views.'],
      ['heart', 'Calm behind the stage', 'Ran sound, lighting, visuals and a team of 10 for a camp with guest artists.'],
    ],
    ach: [['104K', 'views · SINGO video'], ['15K+', 'views in 1 month · CEO TikTok'], ['x10', 'audiovisual crew I led'], ['ART', 'Visual for singer Yuno BigBoi'], ['50%', 'Talent Scholarship, full program']],
    tools: ['Premiere Pro', 'CapCut', 'Canva', 'Notion', 'Remotion', 'OBS Studio'],
    work: [
      { org: 'SINGO Agency', role: 'Media Executive', time: 'Sep 2025 – Nov 2026', items: [
        '**Video & AI:** filmed and edited 130+ TikTok and Shopee videos for 15+ brands; brought AI into post-production for 12+ commercial videos.',
        '**SINGO & ShopCare channels:** top videos reached 104K and 341K views.',
        '**Scripting & PR:** 240+ multi-platform scripts and 49 SEO PR articles for corporate brand verification.',
        '**Coordination & design:** client approvals on Notion; key visuals and tech setup for 12.12 Mega Live.',
      ] },
      { org: 'Phan Thành Design & Construction Consulting', role: 'Personal Branding Intern', time: 'May – Jul 2025', items: [
        'Researched audiences and wrote a personal branding proposal for the CEO; built BNI pitch slides.',
        'Produced 10+ TikToks for the CEO, reaching 15,000+ views in 1 month.',
      ] },
    ],
    edu: { org: 'Van Lang University', time: '2022 – 2026', line: 'Bachelor of Public Relations · GPA 3.53/4.0', certs: 'Certifications: Google – Foundations of Project Management · VSTEP B2 (2024)' },
    extra: [
      { org: 'Khúc Hát Bình Minh', role: 'Vice Head of Production', time: 'Jun – Sep 2024', items: [
        'Edited about 200 photos and produced 10+ videos; filmed the Đầm Sen walk for Agent Orange/Dioxin victims (4 Aug 2024).' ] },
      { org: 'Nguyễn Hữu Cầu High School Spring Camp', role: 'Vice Head of Audiovisual (2023) · Photographer (2019 – 2021)', sub: 'Annual camp, 3 – 4 months of preparation each year', time: '2019 – 2023', items: [
        '**Khắc Xuân 2023:** coordinated lighting, visuals and sound; wrote the technical run of show; led a team of 10; designed a visual for singer Yuno BigBoi.',
        '**Photographer for Về Nhà (2019 – 2020) and 18 độ Xuân (2021);** 2021 featured HIEUTHUHAI and GERDNANG.' ] },
    ],
    foot: 'This CV is the summary. Full videos, photos and designs at',
  },
}

const CSS = `
@page{size:A4;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
:root{--bg:#06070f;--ink:#f3f4ff;--mute:#aab0cc;--line:rgba(144,228,228,.2);--mint:#90e4e4;--pink:#fc0096;--sun:#fcc600;--dark:#07070f}
html{background:#06070f}
html,body{width:210mm;height:296mm}
li,.pitch,.why p,.scan p{text-wrap:pretty}
body{font:9.6pt/1.42 'Be Vietnam Pro',sans-serif;color:var(--ink);-webkit-print-color-adjust:exact;print-color-adjust:exact;overflow:hidden;position:relative;
background:
 radial-gradient(ellipse 70% 40% at 0% 0%,rgba(42,60,245,.42),transparent 70%),
 radial-gradient(ellipse 55% 35% at 100% 55%,rgba(252,0,150,.16),transparent 70%),
 radial-gradient(ellipse 60% 30% at 30% 100%,rgba(144,228,228,.12),transparent 70%),
 var(--bg)}
body::before,body::after{content:"";position:absolute;left:0;right:0;pointer-events:none;z-index:0;
 background:radial-gradient(1.2px 1.2px at 24px 9px,#fff 60%,transparent 62%) 0 0/190px 34px,
 radial-gradient(.9px .9px at 96px 22px,#cfe 60%,transparent 62%) 0 0/190px 34px,
 radial-gradient(1.4px 1.4px at 150px 5px,#fff 60%,transparent 62%) 0 0/190px 34px,
 radial-gradient(.9px .9px at 60px 28px,#ffd 60%,transparent 62%) 0 0/230px 34px}
body::before{top:0;height:9mm}
body::after{bottom:0;height:9mm;transform:scaleX(-1)}
.px{display:inline-block;shape-rendering:crispEdges;vertical-align:middle}
.page{position:relative;z-index:1;display:grid;grid-template-columns:60mm 1fr;height:296mm;overflow:hidden}
aside{padding:12mm 5.5mm 9mm 9mm;display:flex;flex-direction:column;gap:5.2mm;border-right:1px dashed rgba(144,228,228,.25);background:rgba(11,13,38,.55)}
main{padding:12mm 10mm 8mm 7.5mm;display:flex;flex-direction:column;gap:4.2mm;position:relative}
.photo{position:relative;width:42mm;margin-left:1mm}
.photo .frame{width:42mm;height:46mm;border-radius:5mm;overflow:hidden;border:.6mm solid var(--mint);box-shadow:0 0 0 1.6mm rgba(144,228,228,.13)}
.photo img{width:100%;height:100%;object-fit:cover;object-position:60% 40%}
.photo .cat{position:absolute;left:-5mm;bottom:-4mm;width:15mm;height:11.5mm}
.photo .say{position:absolute;left:8mm;bottom:5.5mm;font:6.5pt/1 'Press Start 2P',monospace;color:var(--dark);background:#fff;padding:1.4mm 1.8mm;box-shadow:0 -.6mm 0 #fff,0 .6mm 0 #fff,-.6mm 0 0 #fff,.6mm 0 0 #fff,0 0 0 1.2mm var(--dark)}
h2{display:flex;align-items:center;gap:2mm;font-size:9.3pt;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--mint);margin-bottom:1.7mm}
h2 .px{width:5mm;height:4.2mm}
h2::after{content:"";flex:1;height:2px;margin-left:1mm;background:repeating-linear-gradient(90deg,rgba(144,228,228,.45) 0 3px,transparent 3px 6px)}
aside h2::after{display:none}
.contact a{display:flex;align-items:center;gap:1.8mm;color:var(--ink);text-decoration:none;font-size:8.7pt;margin-bottom:1.2mm}
.contact i{flex:none;width:2.2mm;height:2.2mm;background:var(--pink);display:inline-block}
.contact a.site{color:var(--mint);font-weight:600}
.scan{display:grid;grid-template-columns:22mm 1fr;gap:2.6mm;align-items:center;padding:2.4mm;border:.5mm solid var(--sun);background:rgba(252,198,0,.06);box-shadow:1mm 1mm 0 rgba(252,198,0,.35)}
.scan a{display:block;line-height:0}.qr{width:22mm;height:22mm;display:block}
.scan b{display:block;font-weight:800;font-size:9pt;line-height:1.2;text-transform:uppercase;color:var(--sun);margin-bottom:1mm}
.scan p{font-size:8pt;line-height:1.35;color:#dde0f2}
.ach{display:flex;flex-direction:column;gap:1.5mm}
.ach div{display:grid;grid-template-columns:12mm 1fr;align-items:center;gap:1.8mm;font-size:8.3pt;line-height:1.25;color:#dde0f2}
.ach strong{font:7pt/1 'Press Start 2P',monospace;color:var(--dark);background:var(--mint);text-align:center;padding:1.3mm 0;box-shadow:0 .7mm 0 #3c9a9a}
.ach div:nth-child(4) strong{background:var(--pink);color:#fff;box-shadow:0 .7mm 0 #9e005e}
.ach div:nth-child(5) strong{background:var(--sun);box-shadow:0 .7mm 0 #9a7a00}
.chips{display:flex;flex-wrap:wrap;gap:1.3mm}
.chips span{border:1px solid rgba(144,228,228,.4);background:#11132b;padding:.6mm 1.9mm;font-size:7.7pt;border-radius:1.2mm}
.head{display:flex;justify-content:space-between;align-items:flex-start;gap:4mm}
.hi{font:6.6pt/1 'Press Start 2P',monospace;color:var(--sun);margin-bottom:2.2mm;letter-spacing:.5px}
h1{font-size:28pt;line-height:1;font-weight:800;letter-spacing:-.01em;text-transform:uppercase}
h1 em{font-style:normal;color:var(--mint)}
.role{display:inline-block;margin-top:2.2mm;background:var(--pink);color:var(--dark);font-weight:800;font-size:8.3pt;padding:1mm 2.6mm;box-shadow:0 .8mm 0 #9e005e}
.pitch{margin-top:2.8mm;color:#d9dcf0;font-size:9.4pt;line-height:1.45}
.pitch b{color:var(--mint)}
.deco{display:flex;flex-direction:column;align-items:flex-end;gap:2mm;padding-top:1mm}
.deco .rocket{width:7mm;height:11mm;transform:rotate(35deg)}
.deco .tw{width:4mm;height:4mm}
.flow{display:grid;grid-template-columns:repeat(5,1fr);gap:2.6mm}
.flow div{position:relative;background:linear-gradient(160deg,#1a2268,#11132b);border:1px solid var(--line);border-radius:2mm;padding:1.8mm 2mm 1.9mm}
.flow div:not(:last-child)::after{content:"";position:absolute;right:-2.5mm;top:50%;width:2.2mm;height:2.6mm;margin-top:-1.3mm;background:var(--sun);clip-path:polygon(0 0,0 100%,100% 50%)}
.flow small{display:block;font:5.6pt/1 'Press Start 2P',monospace;color:var(--sun)}
.flow em{display:block;font-style:normal;font-weight:700;font-size:8.4pt;margin-top:1.1mm;color:#fff}
.flow strong{display:block;font-size:13.5pt;line-height:1;color:var(--mint);font-weight:800;margin-top:1mm}
.flow span{display:block;font-size:7.2pt;color:var(--mute);margin-top:.6mm;line-height:1.2}
.flow div:last-child{border-color:var(--pink)}.flow div:last-child strong{color:var(--pink)}
.why{display:grid;grid-template-columns:repeat(3,1fr);gap:2.6mm}
.why div{border-left:.7mm solid var(--pink);padding:.4mm 0 .4mm 2.4mm}
.why b{display:flex;align-items:center;gap:1.5mm;font-size:8.9pt;color:#fff;line-height:1.25}
.why b .px{flex:none;width:4mm;height:3.4mm}
.why p{font-size:8.1pt;color:var(--mute);margin-top:.8mm;line-height:1.35}
.job{margin-bottom:2.6mm}
.job:last-child{margin-bottom:0}
.jh{display:flex;justify-content:space-between;align-items:baseline;gap:3mm}
.jh b{font-size:10.1pt;color:#fff}
.jh time{flex:none;font:6.2pt/1 'Press Start 2P',monospace;color:var(--sun);letter-spacing:.2px}
.jr{color:var(--pink);font-weight:600;font-size:9pt;margin-top:.3mm}
.js{color:var(--mute);font-size:7.9pt}
ul{list-style:none;margin-top:1mm}
li{position:relative;padding-left:4mm;margin-bottom:.8mm;color:#dde0f2;font-size:8.95pt;line-height:1.38}
li::before{content:"";position:absolute;left:0;top:1.8mm;width:1.6mm;height:1.6mm;background:var(--mint)}
li b{color:#fff}
.edu b{display:block;font-size:9.4pt;color:#fff}.edu time{display:block;font:6pt/1 'Press Start 2P',monospace;color:var(--sun);margin:1mm 0 1.2mm}.edu p{font-size:8.3pt;color:#dde0f2;line-height:1.35}.edu p.c{color:var(--mute);font-size:7.9pt;margin-top:.8mm}
.foot{margin-top:auto;display:flex;align-items:center;gap:2mm;color:var(--mute);font-size:7.6pt}
.foot .heart{width:3.2mm;height:2.6mm}.foot a{color:var(--mint);font-weight:600;text-decoration:none}
`

function render(t) {
  const H = (k, icon) => `<h2>${px(icon)}${t.h[k]}</h2>`
  const job = (j) => `<div class="job"><div class="jh"><b>${esc(j.org)}</b><time>${j.time}</time></div><div class="jr">${esc(j.role)}</div>${j.sub ? `<div class="js">${esc(j.sub)}</div>` : ''}<ul>${j.items.map((i) => `<li>${rich(i)}</li>`).join('')}</ul></div>`
  return `<!doctype html><html lang="${t.lang}"><head><meta charset="utf-8"><title>${t.title}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600;700;800&family=Press+Start+2P&display=block">
<style>${CSS}</style></head><body><div class="page">
<aside>
  <div class="photo"><div class="frame"><img src="${photo}" alt=""></div><span class="say">HI!</span>${px('cat', 'cat')}</div>
  <section class="contact">${H('contact', 'bubble')}
    <a href="mailto:${EMAIL}"><i></i>${EMAIL}</a>
    <a href="tel:${PHONE.replace(/ /g, '')}"><i></i>${PHONE}</a>
    <a class="site" href="https://${SITE}"><i></i>${SITE}</a>
  </section>
  <section>${H('scan', 'ufo')}<div class="scan"><a href="${QR_URL}">${qrSvg()}</a><div><b>${t.scan[0]}</b><p>${esc(t.scan[1])}</p></div></div></section>
  <section>${H('ach', 'coin')}<div class="ach">${t.ach.map(([n, l]) => `<div><strong>${n}</strong><span>${esc(l)}</span></div>`).join('')}</div></section>
  <section class="edu">${H('edu', 'pad')}<b>${t.edu.org}</b><time>${t.edu.time}</time>${t.edu.line.split(' · ').map((l) => `<p>${esc(l)}</p>`).join('')}${t.edu.certs.split(': ')[1].split(' · ').map((l) => `<p class="c">${esc(l)}</p>`).join('')}</section>
  <section>${H('tools', 'clapper')}<div class="chips">${t.tools.map((x) => `<span>${x}</span>`).join('')}</div></section>
</aside>
<main>
  <div class="head"><div>
    <p class="hi">PLAYER 1 · READY</p>
    <h1>Lưu Tín <em>Nghĩa</em></h1>
    <span class="role">${t.role}</span>
  </div><div class="deco">${px('rocket', 'rocket')}${px('twinkle', 'tw')}</div></div>
  <p class="pitch">${rich(t.pitch)}</p>
  <section>${H('flow', 'pad')}<div class="flow">${t.flow.map(([i, s, n, l]) => `<div><small>${i}</small><em>${s}</em><strong>${n}</strong><span>${esc(l)}</span></div>`).join('')}</div></section>
  <section>${H('why', 'rocket')}<div class="why">${t.why.map(([ic, b, p]) => `<div><b>${px(ic)}${esc(b)}</b><p>${esc(p)}</p></div>`).join('')}</div></section>
  <section>${H('work', 'camera')}${t.work.map(job).join('')}</section>
  <section>${H('extra', 'heart')}${t.extra.map(job).join('')}</section>
  <div class="foot">${px('heart', 'heart')}<span>${esc(t.foot)} <a href="https://${SITE}">${SITE}</a></span></div>
</main>
</div></body></html>`
}

const { chromium } = require('playwright')
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 794, height: 1123 } })
let ok = true
for (const t of Object.values(T)) {
  const html = render(t)
  writeFileSync(here(`./cv-${t.lang}.html`), html)
  await page.emulateMedia({ media: 'print' })
  await page.setContent(html, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  const over = await page.evaluate(() => {
    // Đo phần tử cuối của mỗi cột so với đáy trang (cột ẩn phần thừa nên scrollHeight không đáng tin).
    const pageBottom = document.querySelector('.page').getBoundingClientRect().bottom
    const gap = (col) => {
      const pad = parseFloat(getComputedStyle(col).paddingBottom)
      const last = Math.max(...[...col.querySelectorAll('*')].map((e) => e.getBoundingClientRect().bottom))
      return Math.round(last - (pageBottom - pad))
    }
    return { main: gap(document.querySelector('main')), aside: gap(document.querySelector('aside')) }
  })
  if (over.main > 0 || over.aside > 0) { ok = false; console.log(`${t.lang}: tràn trang`, over) }
  await page.pdf({ path: here(`../public/${t.file}`), format: 'A4', printBackground: true, preferCSSPageSize: true })
  const pages = (readFileSync(here(`../public/${t.file}`), 'latin1').match(/\/Type\s*\/Page[^s]/g) || []).length
  if (pages !== 1) { ok = false; console.log(`${t.lang}: PDF có ${pages} trang`) }
  await page.screenshot({ path: here(`../.preview/cv-${t.lang}.png`) })
  console.log(`${t.lang}: public/${t.file}`, over, 'trang:', pages)
}
await browser.close()
if (!ok) process.exitCode = 1
