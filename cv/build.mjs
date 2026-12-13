// Dựng CV tiếng Việt và tiếng Anh (A4, 1 trang) theo theme galaxy + pixel 8-bit của portfolio.
// Chạy: node cv/build.mjs   → cv/cv-vi.html, cv/cv-en.html, public/Luu-Tin-Nghia-CV.pdf, public/Luu-Tin-Nghia-CV-EN.pdf
// Cần Playwright (đã có sẵn trong môi trường; máy khác: npm i -D playwright && npx playwright install chromium).
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const here = (p) => fileURLToPath(new URL(p, import.meta.url))
const S = JSON.parse(readFileSync(here('./sprites.json'), 'utf8'))
const photo = 'data:image/jpeg;base64,' + readFileSync(here('../public/images/bac-tu.jpg')).toString('base64')

const px = (n, cls = '') => `<svg class="px ${cls}" viewBox="0 0 ${S[n].w} ${S[n].h}" aria-hidden="true">${S[n].body}</svg>`
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')

const SITE = 'tinnghia22042004.github.io'
const EMAIL = 'tinnghia.work@gmail.com'
const PHONE = '0964 317 356'

const T = {
  vi: {
    lang: 'vi', file: 'Luu-Tin-Nghia-CV.pdf', title: 'CV Lưu Tín Nghĩa',
    role: 'Content Creator · Social Media & Video',
    intro: 'Tôi đam mê kể chuyện bằng nội dung và hình ảnh, thích thử nghiệm ý tưởng mới và muốn phát triển lâu dài trong nghề truyền thông.',
    h: { contact: 'Liên hệ', skills: 'Kỹ năng', tools: 'Công cụ', goals: 'Mục tiêu', work: 'Kinh nghiệm làm việc', edu: 'Học vấn & chứng chỉ', extra: 'Hoạt động ngoại khoá' },
    portfolio: 'Hồ sơ năng lực',
    stats: [['130+', 'video quay, dựng'], ['240+', 'kịch bản'], ['341K', 'lượt xem cao nhất'], ['15+', 'thương hiệu']],
    skills: [
      ['bubble', 'Content', 'Kịch bản, SEO PR, research'],
      ['rocket', 'Campaign Planning', 'Đề xuất chiến dịch, đưa tin sự kiện'],
      ['heart', 'Client Collaboration', 'Duyệt nội dung và theo dõi phản hồi'],
      ['camera', 'Video Production', 'Quay, dựng, motion graphics và hậu kỳ AI'],
    ],
    tools: ['Premiere Pro', 'CapCut', 'Canva', 'Notion', 'Remotion', 'OBS Studio'],
    goals: [['Ngắn hạn', 'Thực chiến từ ý tưởng đến triển khai sáng tạo, tích lũy kinh nghiệm.'],
            ['Dài hạn', 'Xây dựng sự nghiệp truyền thông, vận dụng và trau dồi kiến thức để có nền tảng chuyên môn vững chắc.']],
    work: [
      { org: 'SINGO Agency', role: 'Media Executive', time: '09/2025 – 11/2026', items: [
        '**Sản xuất video & AI:** trực tiếp quay, dựng 130+ video (TikTok, Shopee) cho 15+ thương hiệu; ứng dụng AI hậu kỳ cho 12+ video thương mại.',
        '**Vận hành kênh:** triển khai nội dung kênh SINGO & ShopCare; video cao nhất đạt 104.000 lượt xem (SINGO) và 341.000 lượt xem (ShopCare).',
        '**Kịch bản & PR:** viết 240+ kịch bản đa nền tảng và 49 bài PR chuẩn SEO phục vụ hồ sơ xác minh tích xanh cho doanh nghiệp, đối tác.',
        '**Điều phối & thiết kế:** quản lý tiến độ, duyệt nội dung với khách hàng trên Notion; thiết kế key visual và phụ trách kỹ thuật sự kiện Mega Live 12/12.',
      ] },
      { org: 'Công ty Tư vấn Thiết kế & Xây dựng Phan Thành', role: 'Thực tập sinh Personal Branding', time: '05 – 07/2025', items: [
        'Nghiên cứu tệp khán giả, xây dựng proposal personal branding cho CEO.',
        'Dựng slide thuyết trình BNI; sản xuất 10+ video TikTok đạt 15.000+ lượt xem trong 1 tháng.',
      ] },
    ],
    edu: { org: 'Đại học Văn Lang', time: '2022 – 2026', lines: ['Cử nhân Quan hệ công chúng', 'GPA 3,53/4,0 · Học bổng Tài năng 50% toàn khoá'],
      certT: 'Chứng chỉ', certs: ['Google – Foundations of Project Management', 'VSTEP B2 (2024)'] },
    extra: [
      { org: 'Khúc Hát Bình Minh', role: 'Phó ban Sản xuất', time: '06 – 09/2024', items: [
        'Hậu kỳ khoảng 200 ảnh và sản xuất 10+ video cho toàn bộ chương trình.',
        'Ghi hình tại Đầm Sen (04/08/2024): chương trình Đi bộ đồng hành vì nạn nhân chất độc da cam/dioxin.' ] },
      { org: 'Trại Xuân THPT Nguyễn Hữu Cầu', role: 'Phó ban Audiovisual (Khắc Xuân 2023) · Nhiếp ảnh 2019 – 2021', sub: 'Hội trại truyền thống hằng năm, 3 – 4 tháng chuẩn bị mỗi mùa', time: '2019 – 2023', items: [
        '**Khắc Xuân 2023:** điều phối ánh sáng, hình ảnh và âm thanh; lập kịch bản kỹ thuật; quản lý team 10 người.',
        'Thiết kế 2 visual nghệ sĩ, trong đó có visual cho ca sĩ Yuno BigBoi.',
        '**Nhiếp ảnh Về Nhà (2019 – 2020), 18 độ Xuân (2021);** mùa 2021 có HIEUTHUHAI và GERDNANG.' ] },
    ],
  },
  en: {
    lang: 'en', file: 'Luu-Tin-Nghia-CV-EN.pdf', title: 'CV Luu Tin Nghia',
    role: 'Content Creator · Social Media & Video',
    intro: 'I’m passionate about storytelling through content and visuals, and eager to explore new ideas and grow in communications.',
    h: { contact: 'Contact', skills: 'Skills', tools: 'Tools', goals: 'Career goals', work: 'Work experience', edu: 'Education & certifications', extra: 'Extracurricular activities' },
    portfolio: 'Portfolio',
    stats: [['130+', 'videos filmed & edited'], ['240+', 'scripts'], ['341K', 'top video views'], ['15+', 'brands']],
    skills: [
      ['bubble', 'Content', 'Scriptwriting, SEO PR, audience research'],
      ['rocket', 'Campaign Planning', 'Campaign proposals, event coverage'],
      ['heart', 'Client Collaboration', 'Client approvals and feedback tracking'],
      ['camera', 'Video Production', 'Filming, editing, motion graphics & AI post-production'],
    ],
    tools: ['Premiere Pro', 'CapCut', 'Canva', 'Notion', 'Remotion', 'OBS Studio'],
    goals: [['Short term', 'Gain hands-on experience from concept to execution of creative projects.'],
            ['Long term', 'Build a communications career by applying and expanding knowledge to develop a strong professional foundation.']],
    work: [
      { org: 'SINGO Agency', role: 'Media Executive', time: 'Sep 2025 – Nov 2026', items: [
        '**Video & AI production:** filmed and edited 130+ short-form videos (TikTok, Shopee) for 15+ brands; integrated AI post-production into 12+ commercial videos.',
        '**Channel operations:** spearheaded content for the SINGO & ShopCare channels; top videos reached 104K (SINGO) and 341K (ShopCare) views.',
        '**Scripting & SEO PR:** authored 240+ video/social scripts and 49 SEO PR articles supporting brand verification for corporate clients.',
        '**Coordination & design:** managed timelines and client approvals on Notion; designed key visuals and supported the tech setup for 12.12 Mega Live.',
      ] },
      { org: 'Phan Thành Design & Construction Consulting', role: 'Personal Branding Intern', time: 'May – Jul 2025', items: [
        'Researched audiences and drafted a personal branding proposal for the CEO.',
        'Built BNI slides; made 10+ TikToks reaching 15,000+ views in 1 month.',
      ] },
    ],
    edu: { org: 'Van Lang University', time: '2022 – 2026', lines: ['Bachelor of Public Relations', 'GPA 3.53/4.0 · 50% Talent Scholarship (full program)'],
      certT: 'Certifications', certs: ['Google – Foundations of Project Management', 'VSTEP B2 Certificate (2024)'] },
    extra: [
      { org: 'Khúc Hát Bình Minh', role: 'Vice Head of Production', time: 'Jun – Sep 2024', items: [
        'Edited about 200 photos and produced 10+ videos throughout the programme.',
        'Filmed the Đầm Sen walk (4 Aug 2024) for Agent Orange/Dioxin victims.' ] },
      { org: 'Nguyễn Hữu Cầu High School Spring Camp', role: 'Vice Head of Audiovisual (2023) · Photographer (2019 – 2021)', sub: 'Annual camp, 3 – 4 months of preparation each year', time: '2019 – 2023', items: [
        '**Khắc Xuân 2023:** coordinated lighting, visuals and sound; wrote the technical run of show; led a team of 10.',
        'Designed 2 artist visuals, including one for singer Yuno BigBoi.',
        '**Photographer for Về Nhà (2019 – 2020) and 18 độ Xuân (2021);** 2021 featured HIEUTHUHAI and GERDNANG.' ] },
    ],
  },
}

const CSS = `
@page{size:A4;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
:root{--bg:#06070f;--card:rgba(17,19,43,.78);--ink:#f3f4ff;--mute:#aab0cc;--line:rgba(144,228,228,.2);--mint:#90e4e4;--pink:#fc0096;--sun:#fcc600;--dark:#07070f}
html{background:#06070f}
html,body{width:210mm;height:296mm}
li,.intro,.goal p{text-wrap:pretty}
body{font:9.9pt/1.45 'Be Vietnam Pro',sans-serif;color:var(--ink);-webkit-print-color-adjust:exact;print-color-adjust:exact;overflow:hidden;position:relative;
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
.page{position:relative;z-index:1}
.px{display:inline-block;shape-rendering:crispEdges;vertical-align:middle}
.page{display:grid;grid-template-columns:62mm 1fr;height:296mm;overflow:hidden}
aside{padding:12mm 6mm 10mm 10mm;display:flex;flex-direction:column;gap:6.4mm;border-right:1px dashed rgba(144,228,228,.25);background:rgba(11,13,38,.55)}
main{padding:12mm 11mm 9mm 8mm;display:flex;flex-direction:column;gap:5mm;position:relative}
.photo{position:relative;width:44mm;margin-left:1mm}
.photo .frame{width:44mm;height:52mm;border-radius:5mm;overflow:hidden;border:.6mm solid var(--mint);box-shadow:0 0 0 1.6mm rgba(144,228,228,.13)}
.photo img{width:100%;height:100%;object-fit:cover;object-position:60% 40%}
.photo .cat{position:absolute;left:-5mm;bottom:-4mm;width:15mm;height:11.5mm}
.photo .say{position:absolute;left:8mm;bottom:5.5mm;font:6.5pt/1 'Press Start 2P',monospace;color:var(--dark);background:#fff;padding:1.4mm 1.8mm;box-shadow:0 -.6mm 0 #fff,0 .6mm 0 #fff,-.6mm 0 0 #fff,.6mm 0 0 #fff,0 0 0 1.2mm var(--dark)}
h2{display:flex;align-items:center;gap:2mm;font-size:9.6pt;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--mint);margin-bottom:1.8mm}
h2 .px{width:5.2mm;height:4.4mm}
h2::after{content:"";flex:1;height:2px;margin-left:1mm;background:repeating-linear-gradient(90deg,rgba(144,228,228,.45) 0 3px,transparent 3px 6px)}
aside h2::after{display:none}
.contact a{display:flex;align-items:center;gap:1.8mm;color:var(--ink);text-decoration:none;font-size:8.9pt;margin-bottom:1.4mm}
.contact a.site{align-items:flex-start;flex-wrap:wrap}.contact a.site i{margin-top:1.3mm}.contact a.site small{display:block;width:100%;padding-left:4mm;font-size:8pt;color:var(--mint);font-weight:500}
.contact i{flex:none;width:2.2mm;height:2.2mm;background:var(--pink);display:inline-block}
.contact a.site{color:var(--mint);font-weight:600}
.sk{margin-bottom:2.2mm}
.sk b{display:flex;align-items:center;gap:1.8mm;font-size:9.3pt;color:#fff}
.sk b .px{width:4.6mm;height:3.6mm}
.sk span{display:block;color:var(--mute);font-size:8.6pt;padding-left:6.4mm;line-height:1.35}
.chips{display:flex;flex-wrap:wrap;gap:1.4mm}
.chips span{border:1px solid rgba(144,228,228,.4);background:#11132b;padding:.7mm 2mm;font-size:7.8pt;border-radius:1.2mm}
.goal{margin-bottom:2mm}.goal b{color:var(--sun);font-size:9pt}.goal p{color:var(--mute);font-size:8.6pt;line-height:1.38}
.head{display:flex;justify-content:space-between;align-items:flex-start;gap:4mm}
.hi{font:6.6pt/1 'Press Start 2P',monospace;color:var(--sun);margin-bottom:2.2mm;letter-spacing:.5px}
h1{font-size:29pt;line-height:1;font-weight:800;letter-spacing:-.01em;text-transform:uppercase}
h1 em{font-style:normal;color:var(--mint)}
.role{display:inline-block;margin-top:2.4mm;background:var(--pink);color:var(--dark);font-weight:800;font-size:8.4pt;padding:1mm 2.6mm;box-shadow:0 .8mm 0 #9e005e}
.intro{margin-top:3mm;color:#d9dcf0;font-size:9.6pt;max-width:110mm}
.deco{display:flex;flex-direction:column;align-items:flex-end;gap:2mm;padding-top:1mm}
.deco .rocket{width:7mm;height:11mm;transform:rotate(35deg)}
.deco .tw{width:4mm;height:4mm}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:2mm}
.stats div{position:relative;background:linear-gradient(160deg,#1a2268,#11132b);border:1px solid var(--line);border-radius:2.2mm;padding:2.2mm 2.4mm 2mm}
.stats strong{display:block;font-size:15pt;line-height:1;color:var(--mint);font-weight:800}
.stats span{display:block;font-size:7.8pt;color:var(--mute);margin-top:1mm;line-height:1.25}
.stats .coin{position:absolute;right:1.8mm;top:1.8mm;width:3.4mm;height:3.4mm}
.job{margin-bottom:3mm}
.job:last-child{margin-bottom:0}
.jh{display:flex;justify-content:space-between;align-items:baseline;gap:3mm}
.jh b{font-size:10.4pt;color:#fff}
.jh time{flex:none;font:6.3pt/1 'Press Start 2P',monospace;color:var(--sun);letter-spacing:.2px}
.jr{color:var(--pink);font-weight:600;font-size:9.2pt;margin-top:.3mm}
.js{color:var(--mute);font-size:8pt}
ul{list-style:none;margin-top:1.2mm}
li{position:relative;padding-left:4mm;margin-bottom:1mm;color:#dde0f2;font-size:9.15pt;line-height:1.4}
li::before{content:"";position:absolute;left:0;top:1.9mm;width:1.6mm;height:1.6mm;background:var(--mint)}
li b{color:#fff}
.edu{display:grid;grid-template-columns:1.15fr 1fr;gap:4mm}
.edu p{font-size:9.2pt;color:#dde0f2}.edu .sub{color:var(--mint);font-weight:700;font-size:8.8pt;margin-bottom:.6mm}
.foot{margin-top:auto;display:flex;align-items:center;gap:2mm;color:var(--mute);font-size:7.4pt}
.foot .heart{width:3.2mm;height:2.6mm}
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
    <a class="site" href="https://${SITE}"><i></i>${t.portfolio} ↗<small>${SITE}</small></a>
  </section>
  <section>${H('skills', 'pad')}${t.skills.map(([ic, b, s]) => `<div class="sk"><b>${px(ic)}${b}</b><span>${esc(s)}</span></div>`).join('')}</section>
  <section>${H('tools', 'clapper')}<div class="chips">${t.tools.map((x) => `<span>${x}</span>`).join('')}</div></section>
  <section>${H('goals', 'rocket')}${t.goals.map(([b, p]) => `<div class="goal"><b>${b}</b><p>${esc(p)}</p></div>`).join('')}</section>
</aside>
<main>
  <div class="head"><div>
    <p class="hi">PLAYER 1 · READY</p>
    <h1>Lưu Tín <em>Nghĩa</em></h1>
    <span class="role">${t.role}</span>
    <p class="intro">${esc(t.intro)}</p>
  </div><div class="deco">${px('rocket', 'rocket')}${px('twinkle', 'tw')}</div></div>
  <div class="stats">${t.stats.map(([n, l]) => `<div>${px('coin', 'coin')}<strong>${n}</strong><span>${l}</span></div>`).join('')}</div>
  <section>${H('work', 'camera')}${t.work.map(job).join('')}</section>
  <section>${H('edu', 'coin')}<div class="edu"><div><div class="jh"><b>${t.edu.org}</b><time>${t.edu.time}</time></div>${t.edu.lines.map((l) => `<p>${esc(l)}</p>`).join('')}</div>
    <div><p class="sub">${t.edu.certT}</p>${t.edu.certs.map((c) => `<p>${esc(c)}</p>`).join('')}</div></div></section>
  <section>${H('extra', 'heart')}${t.extra.map(job).join('')}</section>
  <div class="foot">${px('heart', 'heart')}<span>${SITE}</span></div>
</main>
</div></body></html>`
}

const require = createRequire(import.meta.url)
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
