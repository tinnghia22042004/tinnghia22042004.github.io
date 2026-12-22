// Dựng CV tiếng Việt và tiếng Anh (A4, 1 trang) theo theme galaxy + pixel 8-bit của portfolio.
// Chạy: node cv/build.mjs   → cv/cv-vi.html, cv/cv-en.html, public/Luu-Tin-Nghia-CV.pdf, public/Luu-Tin-Nghia-CV-EN.pdf,
//                              public/cv/cv-vi(-800).webp, public/cv/cv-en(-800).webp (ảnh cho trang /cv/)
// Cần Playwright (đã có sẵn trong môi trường; máy khác: npm i -D playwright && npx playwright install chromium).
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)

const here = (p) => fileURLToPath(new URL(p, import.meta.url))
const S = JSON.parse(readFileSync(here('./sprites.json'), 'utf8'))
const photo = 'data:image/jpeg;base64,' + readFileSync(here('../public/images/bac-tu.jpg')).toString('base64')

const px = (n, cls = '') => `<svg class="px ${cls}" viewBox="0 0 ${S[n].w} ${S[n].h}" aria-hidden="true">${S[n].body}</svg>`
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')

const SITE = 'tinnghia22042004.github.io'
const EMAIL = 'tinnghia.work@gmail.com'
const PHONE = '0964 317 356'
const LINKEDIN = 'linkedin.com/in/luutinnghia'

const T = {
  vi: {
    lang: 'vi', file: 'Luu-Tin-Nghia-CV.pdf', title: 'CV Lưu Tín Nghĩa',
    role: 'Content Creator · Social Media & Video',
    pitch: 'Tôi là **Lưu Tín Nghĩa**, một người kỷ luật, nhiệt huyết và luôn chủ động học hỏi. Sau **1,5 năm** làm content ở agency và sự kiện, tôi mong muốn được trải nghiệm, thực chiến nhiều hơn trong sáng tạo nội dung và sản xuất video.',
    h: { contact: 'Liên hệ', scan: 'Xem tác phẩm', ach: 'Thành tích', tools: 'Kỹ năng & công cụ', flow: 'Quy trình sản xuất', why: 'Vì sao chọn tôi', work: 'Kinh nghiệm làm việc', edu: 'Học vấn', extra: 'Hoạt động ngoại khoá' },
    portfolio: 'Portfolio',
    btn: 'Xem portfolio',
    flow: [['1', 'Ý tưởng', 'Đọc brief, tìm insight người xem'], ['2', 'Kịch bản', 'Hook, lời thoại, shot list'], ['3', 'Quay', 'Ánh sáng, khung hình, âm thanh'], ['4', 'Dựng', 'Nhịp, phụ đề, công cụ AI'], ['5', 'Xuất bản & phân tích', 'Đọc số liệu']],
    why: [
      ['camera', 'Không rơi ý giữa các khâu', 'Kịch bản, quay, dựng do một người làm, nên bản cuối giữ đúng tinh thần bản nháp.'],
      ['coin', 'Làm vì kết quả', 'Vận hành kênh thật cho SINGO, ShopCare và CEO Phan Thành; có video vượt 100.000 lượt xem.'],
      ['heart', 'Vững cả hậu trường sự kiện', 'Điều phối âm thanh, ánh sáng, hình ảnh và đội 10 người cho hội trại có nghệ sĩ khách mời.'],
    ],
    ach: [['341K', 'lượt xem · video ShopCare'], ['104K', 'lượt xem · video SINGO'], ['15K+', 'lượt xem/tháng · TikTok CEO'], ['10', 'người trong đội tôi quản lý'], ['50%', 'Học bổng Tài năng toàn khoá']],
    city: 'TP. Hồ Chí Minh',
    skills: ['Viết kịch bản video ngắn', 'Quay & dựng video', 'TikTok Shop · Shopee Video', 'Content marketing', 'PR & bài viết chuẩn SEO', 'Quản lý kênh social media', 'Sản xuất sự kiện'],
    tools: ['Premiere Pro', 'CapCut', 'Canva', 'Notion', 'Remotion', 'OBS Studio', 'Gemini', 'Claude'],
    work: [
      { org: 'SINGO Agency', role: 'Media Executive', time: '09/2025 – 11/2026', items: [
        '**Vận hành kênh:** triển khai nội dung kênh SINGO (@singo.vn) và ShopCare; video cao nhất đạt 104.000 và 341.000 lượt xem.',
        '**Video & AI:** quay, dựng 130+ video TikTok, Shopee cho 15+ thương hiệu; ứng dụng AI hậu kỳ cho 12+ video thương mại.',
        '**Kịch bản & PR:** viết 240+ kịch bản đa nền tảng và 49 bài PR chuẩn SEO cho hồ sơ xác minh tích xanh của doanh nghiệp.',
        '**Điều phối & thiết kế:** quản lý tiến độ, duyệt nội dung với khách trên Notion; thiết kế key visual, phụ trách kỹ thuật sự kiện Mega Live 12/12.',
      ] },
      { org: 'Công ty Tư vấn Thiết kế & Xây dựng Phan Thành', role: 'Thực tập sinh Personal Branding', time: '05/2025 – 07/2025', items: [
        'Xây dựng proposal personal branding cho CEO dựa trên nghiên cứu tệp khán giả; dựng slide thuyết trình cho buổi BNI.',
        'Lên ý tưởng, quay, dựng 10+ video TikTok cho kênh CEO, đạt 15.000+ lượt xem trong 1 tháng.',
      ] },
    ],
    edu: { org: 'Trường Đại học Văn Lang', time: '2022 – 2026', line: 'Cử nhân Quan hệ công chúng · GPA 3,53/4,0', certs: 'Chứng chỉ: Google – Foundations of Project Management · VSTEP B2 (2024)' },
    extra: [
      { org: 'Khúc Hát Bình Minh', role: 'Phó ban Sản xuất', time: '06/2024 – 09/2024', items: [
        'Chương trình gây quỹ vì nạn nhân chất độc da cam/dioxin: dẫn đội 10 người, sản xuất 10+ video, hậu kỳ khoảng 200 ảnh; nhận thư cảm ơn của Hội Nạn nhân chất độc da cam/dioxin TP.HCM.' ] },
      { org: 'Trại Xuân THPT Nguyễn Hữu Cầu', role: 'Phó ban Audiovisual (Khắc Xuân 2023) · Nhiếp ảnh 2019 – 2021', time: '2019 – 2023', items: [
        '**Khắc Xuân 2023:** điều phối ánh sáng, hình ảnh, âm thanh; lập kịch bản kỹ thuật; quản lý team 10 người; thiết kế visual cho ca sĩ Yuno BigBoi.',
        '**Nhiếp ảnh Về Nhà (2019 – 2020), 18 độ Xuân (2021);** mùa 2021 có HIEUTHUHAI và GERDNANG.' ] },
    ],
    ats: { file: 'Luu-Tin-Nghia-CV-ATS.pdf', sumh: 'Tóm tắt', edu: 'Học vấn', exp: 'Kinh nghiệm làm việc', lead: 'Hoạt động & vai trò lãnh đạo', skills: 'Kỹ năng',
      degree: 'Cử nhân Quan hệ công chúng', gpa: 'GPA: 3,53/4,0. Học bổng Tài năng 50% toàn khoá.',
      sk: [['Nội dung', 'Viết kịch bản video ngắn, content marketing, PR và bài viết chuẩn SEO'],
        ['Sản xuất', 'Quay và dựng video, nhiếp ảnh, sản xuất sự kiện'],
        ['Nền tảng', 'TikTok, TikTok Shop, Shopee Video, quản lý kênh social media'],
        ['Công cụ', 'Premiere Pro, CapCut, Canva, Notion, Remotion, OBS Studio'],
        ['AI', 'Gemini, Claude'],
        ['Chứng chỉ', 'Google – Foundations of Project Management, tiếng Anh VSTEP B2 (2024)']],
      summary: 'Content Creator 1,5 năm kinh nghiệm ở agency digital marketing, cùng nhiều dự án sự kiện. Trực tiếp viết kịch bản, quay, dựng 130+ video TikTok, Shopee cho 15+ thương hiệu; video cao nhất đạt 341.000 lượt xem. Thế mạnh: video ngắn cho TikTok Shop, vận hành kênh, viết PR chuẩn SEO.',
      work: [
        ['Vận hành nội dung kênh SINGO (@singo.vn) và ShopCare; video cao nhất đạt 104.000 và 341.000 lượt xem.',
         'Quay và dựng 130+ video TikTok, Shopee cho 15+ thương hiệu; ứng dụng AI vào hậu kỳ 12+ video thương mại.',
         'Viết 240+ kịch bản đa nền tảng và 49 bài PR chuẩn SEO cho hồ sơ xác minh tích xanh của doanh nghiệp.',
         'Quản lý tiến độ, duyệt nội dung với khách hàng trên Notion; thiết kế key visual và phụ trách kỹ thuật sự kiện Mega Live 12/12.'],
        ['Xây dựng proposal personal branding cho CEO dựa trên nghiên cứu tệp khán giả; dựng slide thuyết trình cho buổi BNI.',
         'Lên ý tưởng, quay và dựng 10+ video TikTok cho kênh CEO, đạt 15.000+ lượt xem trong 1 tháng.']],
      extra: [
        ['Dẫn đội 10 người; sản xuất 10+ video và hậu kỳ khoảng 200 ảnh cho chương trình nghệ thuật gây quỹ vì nạn nhân chất độc da cam/dioxin.',
         'Ghi hình buổi đi bộ đồng hành tại Đầm Sen (04/08/2024); chương trình nhận thư cảm ơn của Hội Nạn nhân chất độc da cam/dioxin TP.HCM.'],
        ['Khắc Xuân 2023: điều phối ánh sáng, hình ảnh, âm thanh; lập kịch bản kỹ thuật; quản lý đội 10 người; thiết kế visual cho ca sĩ Yuno BigBoi.',
         'Nhiếp ảnh cho Về Nhà (2019 – 2020) và 18 độ Xuân (2021); mùa 2021 có HIEUTHUHAI và GERDNANG.']] },
    foot: 'CV này là bản tóm tắt. Video, ảnh và thiết kế đầy đủ ở',
  },
  en: {
    lang: 'en', file: 'Luu-Tin-Nghia-CV-EN.pdf', title: 'CV Luu Tin Nghia',
    role: 'Content Creator · Social Media & Video',
    pitch: 'I’m **Lưu Tín Nghĩa**, a disciplined, passionate creator who is always eager to learn. After **1.5 years** in agency and event content, I want more hands-on experience in content creation and video production.',
    h: { contact: 'Contact', scan: 'See the work', ach: 'Achievements', tools: 'Skills & tools', flow: 'Production workflow', why: 'Why hire me', work: 'Work experience', edu: 'Education', extra: 'Extracurricular activities' },
    portfolio: 'Portfolio',
    btn: 'View portfolio',
    flow: [['1', 'Idea', 'Read the brief, find the insight'], ['2', 'Script', 'Hook, lines and shot list'], ['3', 'Shoot', 'Light, framing and sound'], ['4', 'Edit', 'Pacing, captions, AI tools'], ['5', 'Publish & analyze', 'Track the data']],
    why: [
      ['camera', 'No idea lost between steps', 'Script, shoot and edit by one person, so the final cut stays true to the draft.'],
      ['coin', 'Built for results', 'Ran real channels for SINGO, ShopCare and a CEO; two videos passed 100K views.'],
      ['heart', 'Calm behind the stage', 'Ran sound, lighting, visuals and a team of 10 for a camp with guest artists.'],
    ],
    ach: [['341K', 'views · ShopCare video'], ['104K', 'views · SINGO video'], ['15K+', 'views/month · CEO TikTok'], ['10', 'people in the team I led'], ['50%', 'Talent Scholarship, full program']],
    city: 'Ho Chi Minh City, Vietnam',
    skills: ['Short-form video scripting', 'Video shooting & editing', 'TikTok Shop · Shopee Video', 'Content marketing', 'PR & SEO writing', 'Social media management', 'Event production'],
    tools: ['Premiere Pro', 'CapCut', 'Canva', 'Notion', 'Remotion', 'OBS Studio', 'Gemini', 'Claude'],
    work: [
      { org: 'SINGO Agency', role: 'Media Executive', time: 'Sep 2025 – Nov 2026', items: [
        '**Channel growth:** ran content for SINGO (@singo.vn) and ShopCare; top videos reached 104,000 and 341,000 views.',
        '**Video & AI:** filmed and edited 130+ TikTok and Shopee videos for 15+ brands; applied AI in post-production for 12+ commercial videos.',
        '**Scripting & PR:** wrote 240+ multi-platform scripts and 49 SEO PR articles for corporate brand verification.',
        '**Coordination & design:** managed timelines and client approvals on Notion; designed key visuals and ran the tech setup for 12.12 Mega Live.',
      ] },
      { org: 'Phan Thành Design & Construction Consulting', role: 'Personal Branding Intern', time: 'May 2025 – Jul 2025', items: [
        'Built a personal branding proposal for the CEO from audience research; designed the BNI pitch slides.',
        'Planned, filmed and edited 10+ TikToks for the CEO channel, reaching 15,000+ views in 1 month.',
      ] },
    ],
    edu: { org: 'Van Lang University', time: '2022 – 2026', line: 'Bachelor of Public Relations · GPA 3.53/4.0', certs: 'Certifications: Google – Foundations of Project Management · VSTEP B2 (2024)' },
    extra: [
      { org: 'Khúc Hát Bình Minh', role: 'Vice Head of Production', time: 'Jun 2024 – Sep 2024', items: [
        'Charity program for Agent Orange/Dioxin victims: led a team of 10, produced 10+ videos, edited about 200 photos; received a letter of thanks from the HCMC victims association.' ] },
      { org: 'Nguyễn Hữu Cầu High School Spring Camp', role: 'Vice Head of Audiovisual (2023) · Photographer (2019 – 2021)', time: '2019 – 2023', items: [
        '**Khắc Xuân 2023:** coordinated lighting, visuals and sound; wrote the technical run of show; led a team of 10; designed a visual for singer Yuno BigBoi.',
        '**Photographer for Về Nhà (2019 – 2020) and 18 độ Xuân (2021);** 2021 featured HIEUTHUHAI and GERDNANG.' ] },
    ],
    ats: { file: 'Luu-Tin-Nghia-CV-EN-ATS.pdf', sumh: 'Summary', edu: 'Education', exp: 'Experience', lead: 'Leadership & Activities', skills: 'Skills',
      degree: 'Bachelor of Public Relations', gpa: 'GPA: 3.53/4.0. 50% Talent Scholarship for the full program.',
      sk: [['Content', 'Short-form video scripting, content marketing, PR and SEO writing'],
        ['Production', 'Video shooting and editing, photography, event production'],
        ['Platforms', 'TikTok, TikTok Shop, Shopee Video, social media management'],
        ['Tools', 'Premiere Pro, CapCut, Canva, Notion, Remotion, OBS Studio'],
        ['AI', 'Gemini, Claude'],
        ['Certifications', 'Google – Foundations of Project Management, English VSTEP B2 (2024)']],
      summary: 'Content Creator with 1.5 years in a digital marketing agency, plus several live event projects. Scripted, filmed and edited 130+ TikTok and Shopee videos for 15+ brands; top video reached 341,000 views. Strengths: short-form video for TikTok Shop, channel operations and SEO PR writing.',
      work: [
        ['Ran content for the SINGO (@singo.vn) and ShopCare channels; top videos reached 104,000 and 341,000 views.',
         'Filmed and edited 130+ TikTok and Shopee videos for 15+ brands; applied AI in post-production for 12+ commercial videos.',
         'Wrote 240+ multi-platform scripts and 49 SEO PR articles for corporate brand verification profiles.',
         'Managed timelines and client approvals on Notion; designed key visuals and ran the technical setup for 12.12 Mega Live.'],
        ['Built a personal branding proposal for the CEO from audience research; designed the BNI pitch slides.',
         'Planned, filmed and edited 10+ TikTok videos for the CEO channel, reaching 15,000+ views in 1 month.']],
      extra: [
        ['Led a team of 10; produced 10+ videos and edited about 200 photos for a charity arts program for Agent Orange/Dioxin victims.',
         'Filmed the Đầm Sen charity walk (4 Aug 2024); the program received a letter of thanks from the HCMC Association of Agent Orange/Dioxin Victims.'],
        ['Khắc Xuân 2023: coordinated lighting, visuals and sound; wrote the technical run of show; led a team of 10; designed a visual for singer Yuno BigBoi.',
         'Photographer for Về Nhà (2019 – 2020) and 18 độ Xuân (2021); the 2021 season featured HIEUTHUHAI and GERDNANG.']] },
    foot: 'This CV is the summary. Full videos, photos and designs at',
  },
}

const CSS = `
@page{size:A4;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
:root{--bg:#06070f;--ink:#f3f4ff;--mute:#aab0cc;--line:rgba(144,228,228,.2);--mint:#90e4e4;--pink:#fc0096;--sun:#fcc600;--dark:#07070f}
html{background:#06070f}
html,body{width:210mm;height:296mm}
li,.pitch{text-wrap:pretty}
body{font:9.6pt/1.42 'Be Vietnam Pro',sans-serif;color:var(--ink);-webkit-print-color-adjust:exact;print-color-adjust:exact;overflow:hidden;position:relative;
background:
 radial-gradient(ellipse 70% 40% at 0% 0%,rgba(42,60,245,.3),transparent 70%),
 radial-gradient(ellipse 60% 30% at 30% 100%,rgba(144,228,228,.07),transparent 70%),
 var(--bg)}
body::before,body::after{content:"";position:absolute;left:0;right:0;pointer-events:none;z-index:0;
 background:radial-gradient(1.2px 1.2px at 24px 9px,#fff 60%,transparent 62%) 0 0/190px 34px,
 radial-gradient(.9px .9px at 96px 22px,#cfe 60%,transparent 62%) 0 0/190px 34px,
 radial-gradient(1.4px 1.4px at 150px 5px,#fff 60%,transparent 62%) 0 0/190px 34px,
 radial-gradient(.9px .9px at 60px 28px,#ffd 60%,transparent 62%) 0 0/230px 34px}
body::before{top:0;height:9mm}
body::before{opacity:.55}body::after{display:none}
.px{display:inline-block;shape-rendering:crispEdges;vertical-align:middle}
.page{position:relative;z-index:1;display:grid;grid-template-columns:60mm 1fr;height:296mm;overflow:hidden}
aside{padding:12mm 5.5mm 10mm 9mm;display:flex;flex-direction:column;gap:8.4mm;border-right:1px solid rgba(144,228,228,.12);background:rgba(11,13,38,.45)}
main{padding:12mm 10mm 8mm 7.5mm;display:flex;flex-direction:column;gap:6.6mm;position:relative}
.photo{position:relative;width:42mm;margin-left:1mm}
.photo .frame{width:42mm;height:46mm;overflow:hidden;background:var(--mint);padding:.6mm;clip-path:polygon(0 1.6mm,1.6mm 1.6mm,1.6mm 0,calc(100% - 1.6mm) 0,calc(100% - 1.6mm) 1.6mm,100% 1.6mm,100% calc(100% - 1.6mm),calc(100% - 1.6mm) calc(100% - 1.6mm),calc(100% - 1.6mm) 100%,1.6mm 100%,1.6mm calc(100% - 1.6mm),0 calc(100% - 1.6mm))}
.photo .frame img{clip-path:inherit}
.photo img{width:100%;height:100%;object-fit:cover;object-position:60% 40%}
.photo .cat{position:absolute;left:-4mm;bottom:-3.5mm;width:11mm;height:8.5mm}
.photo .say{position:absolute;left:8mm;bottom:5.5mm;font:6.5pt/1 'Press Start 2P',monospace;color:var(--dark);background:#fff;padding:1.4mm 1.8mm;box-shadow:0 -.6mm 0 #fff,0 .6mm 0 #fff,-.6mm 0 0 #fff,.6mm 0 0 #fff,0 0 0 1.2mm var(--dark)}
h2{display:flex;align-items:center;gap:2mm;font-size:9.3pt;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--mint);margin-bottom:1.7mm}
h2 .cur{flex:none;width:1.9mm;height:2.6mm;background:var(--pink);clip-path:polygon(0 0,0 100%,100% 50%)}
h2::after{content:"";flex:1;height:1px;margin-left:1.5mm;background:rgba(144,228,228,.18)}
aside h2::after{display:none}
.contact a{display:flex;align-items:center;gap:1.8mm;color:var(--ink);text-decoration:none;font-size:8.7pt;margin-bottom:1.2mm}
.contact a i{flex:none;width:1.6mm;height:1.6mm;background:var(--mint);display:inline-block}
.contact a.site{color:var(--mint);font-weight:600}
.contact a.pbtn{display:inline-flex;width:auto;align-items:center;gap:1.8mm;margin:2.2mm 0 0;padding:1.5mm 3.6mm 1.4mm 3mm;color:var(--dark);text-decoration:none;font-weight:800;font-size:8.6pt;letter-spacing:.02em;background:var(--mint);box-shadow:inset 0 -.7mm 0 #3c9a9a;clip-path:polygon(0 .8mm,.8mm .8mm,.8mm 0,calc(100% - .8mm) 0,calc(100% - .8mm) .8mm,100% .8mm,100% calc(100% - .8mm),calc(100% - .8mm) calc(100% - .8mm),calc(100% - .8mm) 100%,.8mm 100%,.8mm calc(100% - .8mm),0 calc(100% - .8mm))}
.pbtn span{font:5.4pt/1 'Press Start 2P',monospace}
.ach{display:flex;flex-direction:column;gap:2.4mm}
.ach div{display:grid;grid-template-columns:14mm 1fr;align-items:center;gap:1.8mm;font-size:8.3pt;line-height:1.25;color:#dde0f2}
.ach strong{font:8pt/1 'Press Start 2P',monospace;color:var(--sun);letter-spacing:-.2px}
.sk{list-style:none;margin:0 0 2.4mm;padding:0;display:flex;flex-direction:column;gap:1mm}
aside .sk li{font-size:8.4pt;color:var(--ink);margin:0;padding:0;line-height:1.3}
aside .sk li::before{display:none}
.contact p.city{display:flex;align-items:center;gap:1.8mm;font-size:8.7pt;color:var(--mute);margin-bottom:1.2mm}
.contact p.city i{flex:none;width:1.6mm;height:1.6mm;background:var(--mint);opacity:.5}
.inv{display:grid;grid-template-columns:1fr 1fr;gap:1.4mm 2mm}
.inv span{display:flex;align-items:center;gap:1.6mm;font-size:8.2pt;color:#dde0f2}.inv span::before{content:"";flex:none;width:1.3mm;height:1.3mm;background:var(--mint);opacity:.7}
.head{display:flex;justify-content:space-between;align-items:flex-start;gap:4mm}
.hi{font:6.6pt/1 'Press Start 2P',monospace;color:var(--sun);margin-bottom:2.2mm;letter-spacing:.5px}
h1{font-size:28pt;line-height:1;font-weight:800;letter-spacing:-.01em;text-transform:uppercase}
h1 em{font-style:normal;color:var(--mint)}
.role{display:inline-block;margin-top:2.2mm;color:var(--mint);font-weight:700;font-size:9pt;letter-spacing:.2px}
.pitch{margin-top:3.4mm;color:#d9dcf0;font-size:9.8pt;line-height:1.55}
.pitch b{color:var(--mint)}
.deco{display:flex;flex-direction:column;align-items:flex-end;gap:2mm;padding-top:1mm}
.deco .rocket{width:7mm;height:11mm;transform:rotate(35deg)}
.deco .tw{width:4mm;height:4mm}
.flow{position:relative;display:grid;grid-template-columns:repeat(5,1fr);gap:2.4mm;margin-top:.6mm}
.flow::before{content:"";position:absolute;left:4mm;right:calc(20% - 1mm);top:2.6mm;height:.5mm;background:repeating-linear-gradient(90deg,var(--mint) 0 1.2mm,transparent 1.2mm 2.2mm);opacity:.55}
.flow div{position:relative}
.flow b{position:relative;display:grid;place-items:center;width:5.2mm;height:5.2mm;background:#0b0d22;border:.45mm solid var(--mint);font:5.6pt/1 'Press Start 2P',monospace;color:var(--mint);box-shadow:.6mm .6mm 0 rgba(144,228,228,.25)}
.flow div:last-child b{background:var(--mint);color:var(--dark)}
.flow em{display:flex;align-items:center;gap:1.3mm;font-style:normal;font-weight:700;font-size:9.2pt;line-height:1.25;margin-top:1.5mm;color:#fff}
.flow em svg{width:2.9mm;height:2.4mm;flex:none;shape-rendering:crispEdges}
.flow span{display:block;font-size:7.9pt;color:var(--mute);margin-top:.7mm;line-height:1.35}
.why{display:grid;grid-template-columns:repeat(3,1fr);gap:2.6mm}
.why div{border-left:.7mm solid var(--pink);padding:.4mm 0 .4mm 2.4mm}
.why b{display:flex;align-items:center;gap:1.5mm;font-size:8.9pt;color:#fff;line-height:1.25}
.why b .px{flex:none;width:4mm;height:3.4mm}
.why p{font-size:8.1pt;color:var(--mute);margin-top:.8mm;line-height:1.35}
.job{margin-bottom:4.6mm}
.job:last-child{margin-bottom:0}
.jh{display:flex;justify-content:space-between;align-items:baseline;gap:3mm}
.jh b{font-size:10.1pt;color:#fff}
.jh time{flex:none;font:6.2pt/1 'Press Start 2P',monospace;color:var(--sun);letter-spacing:.2px}
.jr{color:#e7a3cb;font-weight:600;font-size:9pt;margin-top:.3mm}
.js{color:var(--mute);font-size:7.9pt}
ul{list-style:none;margin-top:1.6mm}
li{position:relative;padding-left:4mm;margin-bottom:1.3mm;color:#dde0f2;font-size:9.4pt;line-height:1.48}
li::before{content:"";position:absolute;left:0;top:1.8mm;width:1.6mm;height:1.6mm;background:var(--mint)}
li b{color:#fff}
.edu b{display:block;font-size:9.4pt;color:#fff}.edu time{display:block;font:6pt/1 'Press Start 2P',monospace;color:var(--sun);margin:1mm 0 1.2mm}.edu p{font-size:8.3pt;color:#dde0f2;line-height:1.35}.edu p.c{color:var(--mute);font-size:7.9pt;margin-top:.8mm}
.foot{margin-top:auto;display:flex;align-items:center;gap:3mm;color:var(--mute);font-size:7.6pt;border-top:1px solid rgba(144,228,228,.14);padding-top:2mm}
.foot b{font:6pt/1 'Press Start 2P',monospace;color:var(--sun)}
.foot a{color:var(--mint);font-weight:600;text-decoration:none}
`

function render(t) {
  const H = (k) => `<h2><i class="cur"></i>${t.h[k]}</h2>`
  const TICK = '<svg viewBox="0 0 6 5" aria-hidden="true"><path fill="#fcc600" d="M5 0h1v1H5zM4 1h1v1H4zM3 2h1v1H3zM0 2h1v1H0zM1 3h1v1H1zM2 3h1v1H2zM2 4h1v1H2z"/></svg>'
  const job = (j) => `<div class="job"><div class="jh"><b>${esc(j.org)}</b><time>${j.time}</time></div><div class="jr">${esc(j.role)}</div>${j.sub ? `<div class="js">${esc(j.sub)}</div>` : ''}<ul>${j.items.map((i) => `<li>${rich(i)}</li>`).join('')}</ul></div>`
  return `<!doctype html><html lang="${t.lang}"><head><meta charset="utf-8"><title>${t.title}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600;700;800&family=Press+Start+2P&display=block">
<style>${CSS}</style></head><body><div class="page">
<aside>
  <div class="photo"><div class="frame"><img src="${photo}" alt=""></div>${px('cat', 'cat')}</div>
  <section class="contact">${H('contact')}
    <a href="mailto:${EMAIL}"><i></i>${EMAIL}</a>
    <a href="tel:${PHONE.replace(/ /g, '')}"><i></i>${PHONE}</a>
    <a href="https://www.${LINKEDIN}"><i></i>${LINKEDIN}</a>
    <p class="city"><i></i>${t.city}</p>
    <a class="pbtn" href="https://${SITE}"><span>▶</span>${t.btn}</a>
  </section>
  <section>${H('ach')}<div class="ach">${t.ach.map(([n, l]) => `<div><strong>${n}</strong><span>${esc(l)}</span></div>`).join('')}</div></section>
  <section class="edu">${H('edu')}<b>${t.edu.org}</b><time>${t.edu.time}</time>${t.edu.line.split(' · ').map((l) => `<p>${esc(l)}</p>`).join('')}${t.edu.certs.split(': ')[1].split(' · ').map((l) => `<p class="c">${esc(l)}</p>`).join('')}</section>
  <section>${H('tools')}<ul class="sk">${t.skills.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><div class="inv">${t.tools.map((x) => `<span>${x}</span>`).join('')}</div></section>
</aside>
<main>
  <div class="head"><div>
    <p class="hi"><img src="${HI}" alt="" style="height:2.4mm;display:block"></p>
    <h1>Lưu Tín <em>Nghĩa</em></h1>
    <span class="role">${t.role}</span>
  </div></div>
  <p class="pitch">${rich(t.pitch)}</p>
  <section>${H('flow')}<div class="flow">${t.flow.map(([i, s, l]) => `<div><b>${i}</b><em>${TICK}${s}</em><span>${esc(l)}</span></div>`).join('')}</div></section>

  <section>${H('work')}${t.work.map(job).join('')}</section>
  <section>${H('extra')}${t.extra.map(job).join('')}</section>
  <div class="foot"><span>${esc(t.foot)} <a href="https://${SITE}">${SITE}</a></span></div>
</main>
</div></body></html>`
}

// Bản 1 cột cho cổng tuyển dụng / hệ thống lọc CV: đọc từ trên xuống, tên mục chuẩn, nền sáng in được.
const ATS_CSS = `
@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}
html,body{width:210mm}
body{font:10.8pt/1.3 Tinos,'Times New Roman',serif;color:#000;padding:13mm 18mm 10mm}
header{text-align:center;margin-bottom:3mm}
h1{font-size:20pt;font-weight:700;line-height:1.1}
.ct{font-size:10.5pt;margin-top:1.2mm}.ct a{color:inherit;text-decoration:none}
h2{font-size:11.5pt;font-weight:700;text-align:left;margin:3.6mm 0 1.4mm;padding-bottom:.6mm;border-bottom:.6pt solid #000}
.row{display:flex;justify-content:space-between;gap:4mm}.row b{font-weight:700}
.row i{font-style:italic}
.job{margin-bottom:2.4mm}
ul{padding-left:5mm;margin-top:.6mm}li{margin-bottom:.4mm}
p.sk{margin-bottom:.8mm}p.sk b{font-weight:700}
`
function renderAts(t) {
  const A = t.ats
  const job = (j, items) => `<div class="job"><div class="row"><b>${esc(j.org)}</b><span>${j.time}</span></div><div class="row"><i>${esc(j.role)}</i></div><ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>`
  return `<!doctype html><html lang="${t.lang}"><head><meta charset="utf-8"><title>${t.title}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Tinos:ital,wght@0,400;0,700;1,400&display=block">
<style>${ATS_CSS}</style></head><body>
<header><h1>Lưu Tín Nghĩa</h1>
<p class="ct">${t.city} • <a href="mailto:${EMAIL}">${EMAIL}</a> • <a href="tel:${PHONE.replace(/ /g, '')}">${PHONE}</a></p>
<p class="ct"><a href="https://www.${LINKEDIN}">${LINKEDIN}</a> • <a href="https://${SITE}">${SITE}</a></p></header>
${A.summary ? `<h2>${A.sumh}</h2><p>${esc(A.summary)}</p>` : ''}
<h2>${A.edu}</h2>
<div class="job"><div class="row"><b>${t.edu.org}</b><span>${t.edu.time}</span></div><div class="row"><i>${A.degree}</i></div><ul><li>${A.gpa}</li></ul></div>
<h2>${A.exp}</h2>${t.work.map((j, i) => job(j, A.work[i])).join('')}
<h2>${A.lead}</h2>${t.extra.map((j, i) => job(j, A.extra[i])).join('')}
<h2>${A.skills}</h2>${A.sk.map(([k, v]) => `<p class="sk"><b>${k}:</b> ${esc(v)}</p>`).join('')}
</body></html>`
}
async function meta(file, t, extra = '') {
  const { PDFDocument } = require('pdf-lib')
  const f = here(`../public/${file}`)
  const doc = await PDFDocument.load(readFileSync(f))
  doc.setTitle(`${t.title}${extra}`); doc.setAuthor('Lưu Tín Nghĩa'); doc.setSubject(t.role)
  doc.setKeywords(['Content Creator', 'Social Media', 'Video', ...t.skills, ...t.tools]); doc.setCreator('tinnghia22042004.github.io')
  writeFileSync(f, await doc.save())
}

const { chromium } = require('playwright')
const browser = await chromium.launch()
// "PLAYER 1 · READY" dựng thành ảnh: để dòng chữ đầu tiên máy lọc CV đọc được là tên, không phải chữ trang trí.
let HI
{
  const p = await browser.newPage({ deviceScaleFactor: 4 })
  await p.setContent(`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=block"><span id="h" style="display:inline-block;font:6.6pt/1 'Press Start 2P',monospace;color:#fcc600;letter-spacing:.5px;white-space:nowrap">PLAYER 1 · READY</span>`, { waitUntil: 'networkidle' })
  await p.evaluate(() => document.fonts.ready)
  HI = 'data:image/png;base64,' + (await p.locator('#h').screenshot({ omitBackground: true })).toString('base64')
  await p.close()
}
const page = await browser.newPage({ viewport: { width: 794, height: 1123 } })
let ok = true

// CV theo từng tin tuyển dụng: node cv/build.mjs --job cv/jobs/<ten>.json
// File JSON chỉ ghi phần cần đổi so với bản chung (xem cv/jobs/_mau.json). Kết quả nằm ở cv/out/, không đưa lên portfolio.
const jobArg = process.argv.indexOf('--job')
if (jobArg > 0) {
  const { mkdirSync } = await import('node:fs')
  const J = JSON.parse(readFileSync(process.argv[jobArg + 1], 'utf8'))
  const merge = (a, b) => { for (const [k, v] of Object.entries(b)) a[k] = v && typeof v === 'object' && !Array.isArray(v) && a[k] ? merge({ ...a[k] }, v) : v; return a }
  const t = merge(structuredClone(T[J.lang || 'vi']), J.cv || {})
  mkdirSync(here('./out'), { recursive: true })
  const base = here(`./out/${J.slug}`)
  for (const [kind, html] of [['', render(t)], ['-harvard', renderAts(t)]]) {
    await page.emulateMedia({ media: 'print' })
    await page.setContent(html, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    await page.pdf({ path: `${base}${kind}.pdf`, format: 'A4', printBackground: true, preferCSSPageSize: true })
    const n = (await require('pdf-lib').PDFDocument.load(readFileSync(`${base}${kind}.pdf`))).getPageCount()
    console.log(`cv/out/${J.slug}${kind}.pdf`, 'trang:', n)
    if (n !== 1) process.exitCode = 1
  }
  await browser.close()
  process.exit()
}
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
  await meta(t.file, t)
  const ats = renderAts(t)
  writeFileSync(here(`./cv-${t.lang}-ats.html`), ats)
  await page.setContent(ats, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.pdf({ path: here(`../public/${t.ats.file}`), format: 'A4', printBackground: true, preferCSSPageSize: true })
  await meta(t.ats.file, t, ' (ATS)')
  // Chèn bản chữ vào trang /cv/ để AI và công cụ tuyển dụng đọc được (ảnh CV không có chữ).
  const cvp = here('../public/cv/index.html')
  const body = ats.split('<body>')[1].split('</body>')[0].replace(/<h1>(.*?)<\/h1>/, '<p class="nm">$1</p>').trim()
  writeFileSync(cvp, readFileSync(cvp, 'utf8').replace(new RegExp(`<!--txt-${t.lang}-->[\\s\\S]*?<!--/txt-${t.lang}-->`), () => `<!--txt-${t.lang}-->${body}<!--/txt-${t.lang}-->`))
  const ap = (await require('pdf-lib').PDFDocument.load(readFileSync(here(`../public/${t.ats.file}`)))).getPageCount()
  if (ap !== 1) { ok = false; console.log(`${t.lang}: bản ATS có ${ap} trang`) }
  console.log(`${t.lang}: public/${t.ats.file} trang:`, ap)
  console.log(`${t.lang}: public/${t.file}`, over, 'trang:', pages)
}
// Ảnh xem trước cho trang /cv/ của portfolio (nét trên màn hình retina).
const ctx = await browser.newContext({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 })
const shot = await ctx.newPage()
const links = {}
for (const t of Object.values(T)) {
  await shot.setContent(render(t), { waitUntil: 'networkidle' })
  await shot.evaluate(() => document.fonts.ready)
  // Ảnh WebP 2 cỡ: 1588px cho màn hình lớn, 800px cho điện thoại. Chromium tự mã hoá WebP qua canvas.
  const png = (await shot.screenshot({ type: 'png' })).toString('base64')
  for (const [w, suf] of [[1588, ''], [800, '-800']]) {
    const b64 = await shot.evaluate(async ({ png, w }) => {
      const img = new Image(); img.src = 'data:image/png;base64,' + png; await img.decode()
      const c = document.createElement('canvas'); c.width = w; c.height = Math.round(img.height * w / img.width)
      const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(img, 0, 0, c.width, c.height)
      return c.toDataURL('image/webp', 0.8).split(',')[1]
    }, { png, w })
    writeFileSync(here(`../public/cv/cv-${t.lang}${suf}.webp`), Buffer.from(b64, 'base64'))
  }
  // Vị trí các link trong CV (theo %), để trang /cv/ phủ vùng bấm lên ảnh.
  links[t.lang] = await shot.evaluate(() => [...document.querySelectorAll('a[href]')].map((a) => {
    const r = a.getBoundingClientRect(), W = innerWidth, H = innerHeight
    return { href: a.href.replace('https://tinnghia22042004.github.io/', '/'), label: a.textContent.replace('▶', '').trim(),
      x: +(r.left / W * 100).toFixed(2), y: +(r.top / H * 100).toFixed(2), w: +(r.width / W * 100).toFixed(2), h: +(r.height / H * 100).toFixed(2) }
  }))
}
writeFileSync(here('../public/cv/links.json'), JSON.stringify(links))
await browser.close()
if (!ok) process.exitCode = 1
