// Everything about Tín Nghĩa lives here. The pages read from this file.

export const site = {
  name: 'Tín Nghĩa',
  fullName: 'Lưu Tín Nghĩa',
  role: 'PR, social media and content production',
  location: 'Saigon',
  timezone: 'Asia/Ho_Chi_Minh',
  email: 'tinnghia.work@gmail.com',
  cv: '/Luu-Tin-Nghia-CV.pdf',
  phone: '0964317356',
  address: 'Dong Thanh Commune, Ho Chi Minh City',
  available: true,
  intro:
    'A dynamic young individual passionate about continuous self-development. I believe that the more I cultivate my own value, the more I can contribute and be truly valued by my company.',
  marquee: ['Social media', 'PR branding', 'Content production', 'Photo and video', 'Event media', 'Photography'],
}

export type ProjectKind = 'Work experience' | 'Project' | 'Event'

export interface Reel {
  src: string
  poster: string
  label: string
}

/** A labelled set of reels, e.g. ShopCare, client brands, agency channel. */
export interface ReelGroup {
  title: string
  note: string
  /** What the work achieved, shown under the note. No clip counts. */
  outcomes?: string[]
  reels: Reel[]
}

export interface Project {
  slug: string
  title: string
  kind: ProjectKind
  client: string
  category: string
  /** Shown to the reader: a month range when it is known, a year when it is not. */
  period: string
  cover: string
  /** Two vertical reels used as the cover, side by side. `cover` stays as the fallback. */
  coverReels?: Reel[]
  tint: string
  summary: string
  role: string[]
  deliverables: string[]
  link?: string
  linkLabel?: string
  reelGroups?: ReelGroup[]
  body: string[]
  gallery: string[]
  size: 'large' | 'small'
}

/**
 * Newest first. The two paid roles come first (work experience), then the
 * projects and events, then personal work further down the page.
 */
export const projects: Project[] = [
  {
    slug: 'singo-agency',
    title: 'SINGO Agency',
    kind: 'Work experience',
    client: 'SINGO Agency',
    category: 'Social content',
    period: '09/2025 – 11/2026',
    cover: '/images/singo/singo-edu-ads-2.jpg',
    coverReels: [
      { src: '/images/singo/singo-edu-ads-2.mp4', poster: '/images/singo/singo-edu-ads-2.jpg', label: 'Ads Pioneer Talk' },
      { src: '/images/singo/singo-edu-tsp-14.mp4', poster: '/images/singo/singo-edu-tsp-14.jpg', label: 'Seller Guide TSP 14' },
      { src: '/images/singo/shopcare-live-thuan-tien.mp4', poster: '/images/singo/shopcare-live-thuan-tien.jpg', label: 'One-Tap Buying' },
    ],
    tint: '#e9e3d5',
    summary:
      'Three main streams at SINGO: education content for the SINGO channel, commercial videos for clients, and videos for ShopCare.',
    role: [
      'Video scripts',
      'Content ideation',
      'Social media planning',
      'Filming and editing',
      'Graphic and frame design',
      'Fanpage and TikTok posts',
      'PR articles',
      'Event coverage',
    ],
    deliverables: [
      'TikTok Shop education videos',
      'ShopCare app content',
      'Client brand videos',
      'Fanpage and TikTok posts',
      'Press and PR articles',
    ],
    body: [
      'A year in the SINGO media team, making TikTok Shop content and brand videos.',
      'I wrote the scripts, planned the posting calendar, shot and cut the video, and designed the graphics and frames that go with each post.',
      'Most of the education output was for the SINGO TikTok channel, aimed at people who sell on TikTok Shop. The frame was 9:16 at 1080x1920, with the SINGO red and the off-white background.',
      'The commercial videos are made for client shops: shoes, kids sandals, sauce, home decor, food, beauty and fashion. Each one puts the product in frame and keeps one clear selling point.',
      'ShopCare is the shopping app developed by GoStream. I made content for the ShopCare channel with creator Thanh T, shot in the SINGO live room. The app came in naturally, about one fifth of the video, with no direct ad: comments carried the call to action instead.',
      'Below, the work sits in the three main groups: education content for SINGO, commercial client videos, and ShopCare videos.',
    ],
    reelGroups: [
      {
        title: 'Education content for SINGO',
        note: 'TikTok Shop education videos for sellers, made for the SINGO channel. Scripts, frames and graphics in the SINGO red and off-white style, 9:16.',
        outcomes: ['TikTok @singo.vn: 60.5K likes in total', 'TikTok @singo.vn: 2,460 followers', 'End-to-end ownership: idea, script, shoot, edit and frame design'],
        reels: [
          { src: '/images/singo/singo-edu-ads-2.mp4', poster: '/images/singo/singo-edu-ads-2.jpg', label: 'Ads Pioneer Talk' },
          { src: '/images/singo/singo-edu-ads-kb10.mp4', poster: '/images/singo/singo-edu-ads-kb10.jpg', label: 'Ads Troubleshooting' },
          { src: '/images/singo/singo-edu-ads-7.mp4', poster: '/images/singo/singo-edu-ads-7.jpg', label: 'Current Shop Metrics' },
          { src: '/images/singo/singo-edu-anh-hoa.mp4', poster: '/images/singo/singo-edu-anh-hoa.jpg', label: 'Manual Ads Setup' },
          { src: '/images/singo/singo-edu-quynh-shopee-live.mp4', poster: '/images/singo/singo-edu-quynh-shopee-live.jpg', label: 'Live Product Demo' },
          { src: '/images/singo/singo-edu-shopee-live-kenh.mp4', poster: '/images/singo/singo-edu-shopee-live-kenh.jpg', label: 'Live Room Tour' },
          { src: '/images/singo/singo-edu-tsp-14.mp4', poster: '/images/singo/singo-edu-tsp-14.jpg', label: 'Seller Guide TSP 14' },
          { src: '/images/singo/singo-edu-tsp-04.mp4', poster: '/images/singo/singo-edu-tsp-04.jpg', label: 'Product Campaign Tips' },
          { src: '/images/singo/singo-edu-tsp-3.mp4', poster: '/images/singo/singo-edu-tsp-3.jpg', label: 'Appeal Approved' },
          { src: '/images/singo/singo-edu-tsp-6.mp4', poster: '/images/singo/singo-edu-tsp-6.jpg', label: 'Understanding Sellers' },
          { src: '/images/singo/singo-edu-tich-xanh.mp4', poster: '/images/singo/singo-edu-tich-xanh.jpg', label: 'Verified Badge Update' },
        ],
      },
      {
        title: 'Commercial videos for clients',
        note: 'Finished commercial videos made for client shops: shoes, kids sandals, sauce, home decor, food, beauty and fashion. Each one puts the product in frame and keeps one clear selling point.',
        outcomes: ['One clear selling point per video', 'Product hero shot in every frame', 'Script, shoot and edit handled in-house'],
        reels: [
          { src: '/images/singo/singo-drive-gao.mp4', poster: '/images/singo/singo-drive-gao.jpg', label: '2026 Hot Shoes' },
          { src: '/images/singo/singo-drive-mario.mp4', poster: '/images/singo/singo-drive-mario.jpg', label: 'Kids Sandals' },
          { src: '/images/singo/singo-drive-tom-yum.mp4', poster: '/images/singo/singo-drive-tom-yum.jpg', label: 'Tom Yum Sauce' },
          { src: '/images/singo/singo-drive-hobby.mp4', poster: '/images/singo/singo-drive-hobby.jpg', label: 'Home Decor Dispenser' },
          { src: '/images/singo/singo-drive-nam-xanh.mp4', poster: '/images/singo/singo-drive-nam-xanh.jpg', label: 'Nam Xanh Talk' },
          { src: '/images/singo/singo-drive-sandani.mp4', poster: '/images/singo/singo-drive-sandani.jpg', label: 'Packaging Process' },
          { src: '/images/singo/singo-client-an-nhien.mp4', poster: '/images/singo/singo-client-an-nhien.jpg', label: 'Barley Cereal' },
          { src: '/images/singo/singo-client-kody.mp4', poster: '/images/singo/singo-client-kody.jpg', label: 'KODY Silk Pyjamas' },
          { src: '/images/singo/singo-client-le-tuoi.mp4', poster: '/images/singo/singo-client-le-tuoi.jpg', label: 'Serum No1' },
          { src: '/images/singo/singo-client-thuan-chay.mp4', poster: '/images/singo/singo-client-thuan-chay.jpg', label: 'Morning Wellness Drink' },
          { src: '/images/singo/singo-client-taki.mp4', poster: '/images/singo/singo-client-taki.jpg', label: '8-Hour Foundation' },
          { src: '/images/singo/singo-reel-butterfly.mp4', poster: '/images/singo/singo-reel-butterfly.jpg', label: 'Glamorous Butterfly' },
          { src: '/images/singo/singo-reel-caselove.mp4', poster: '/images/singo/singo-reel-caselove.jpg', label: 'Bear Phone Cases' },
          { src: '/images/singo/singo-reel-cap-sac.mp4', poster: '/images/singo/singo-reel-cap-sac.jpg', label: '60% in 30 Minutes' },
          { src: '/images/singo/singo-reel-xoi-bo-cau.mp4', poster: '/images/singo/singo-reel-xoi-bo-cau.jpg', label: 'Pigeon Sticky Rice' },
          { src: '/images/singo/singo-reel-xoi-cua.mp4', poster: '/images/singo/singo-reel-xoi-cua.jpg', label: 'Crab Sticky Rice' },
          { src: '/images/singo/singo-reel-tong-hop.mp4', poster: '/images/singo/singo-reel-tong-hop.jpg', label: 'H\'Mong Chicken Pot' },
        ],
      },
      {
        title: 'ShopCare videos',
        note: 'Content for the ShopCare channel, the shopping app by GoStream, filmed with creator Thanh T in the SINGO live room. The app appears naturally in the video, with no direct ad.',
        outcomes: ['TikTok @shopcare.vn: 5,337 likes in total', 'TikTok @shopcare.vn: 4,247 followers', 'App shown naturally, about one fifth of each video'],
        reels: [
          { src: '/images/singo/shopcare-auto-ghim.mp4', poster: '/images/singo/shopcare-auto-ghim.jpg', label: 'Auto-Pin in Live' },
          { src: '/images/singo/shopcare-autoghim-fixx.mp4', poster: '/images/singo/shopcare-autoghim-fixx.jpg', label: 'Pin the Right Product' },
          { src: '/images/singo/shopcare-kiem-tiet-kiem.mp4', poster: '/images/singo/shopcare-kiem-tiet-kiem.jpg', label: 'Earn or Save?' },
          { src: '/images/singo/shopcare-live-thuan-tien.mp4', poster: '/images/singo/shopcare-live-thuan-tien.jpg', label: 'One-Tap Buying' },
          { src: '/images/singo/shopcare-fix.mp4', poster: '/images/singo/shopcare-fix.jpg', label: 'Solo Selling' },
          { src: '/images/singo/shopcare-hoa-hong.mp4', poster: '/images/singo/shopcare-hoa-hong.jpg', label: '100M Revenue Story' },
          { src: '/images/singo/shopcare-autoghim-2.mp4', poster: '/images/singo/shopcare-autoghim-2.jpg', label: 'Auto-Pin Guide' },
          { src: '/images/singo/shopcare-thanh-t.mp4', poster: '/images/singo/shopcare-thanh-t.jpg', label: 'Live Chat Q&A' },
          { src: '/images/singo/shopcare-chi-tu.mp4', poster: '/images/singo/shopcare-chi-tu.jpg', label: 'Seller Workflow Tips' },
        ],
      },
    ],
    gallery: [],
    size: 'large',
  },
  {
    slug: 'ceo-personal-branding',
    title: 'CEO Personal Branding',
    kind: 'Work experience',
    client: 'Phan Thanh Furniture',
    category: 'Personal PR',
    period: '05/2025 – 07/2025',
    cover: '/images/ceo.png',
    tint: '#1b1b1b',
    summary:
      'A TikTok series that made CEO Phan Thành Chí a known interior design voice, not just a company name.',
    role: ['Content ideas', 'Content direction', 'Filming', 'Editing', 'Team coordination'],
        deliverables: ['9 TikTok videos (my portfolio)', '~1,000 likes in total (my portfolio)', '~1,000 views per video on average (my portfolio)', 'One month of work'],
    body: [
      'One month, nine TikTok videos. I made the CEO of Phan Thanh a known voice on interior design.',
      'I set the ideas and the direction, filmed and edited each video, and kept the team on schedule. My portfolio records 9 videos in just over one month, nearly 1,000 likes in total, and about 1,000 views per video on average.',
    ],
    gallery: ['/images/ceo-tiktok.png'],
    size: 'small',
  },
  {
    slug: 'cham-phay',
    title: 'Chấm Phẩy',
    kind: 'Project',
    client: 'SPREAD — NHC Media and Press Club',
    category: 'Photo series',
    period: '2019',
    cover: '/images/cham-phay-cover.jpg',
    tint: '#e4e0d8',
    summary:
      'A photo series about one-sided love and youth, made with SPREAD for its Facebook page. I worked as an assistant on the shoot.',
    role: ['Assistant', 'Shoot support', 'Photo series support'],
    deliverables: ['17 photos (Facebook album)', '620 reactions (Facebook album)', '52 comments (Facebook album)', '123 shares (Facebook album)', 'Facebook photo album'],
    link: 'https://www.facebook.com/media/set/?set=a.852895748489547&type=3',
    linkLabel: 'View the album on Facebook',
    body: [
      'A 17-photo series for SPREAD, the NHC Media and Press Club.',
      'The series is called “Thư tương tư gửi một thời tuổi trẻ”. It tells the story of one-sided love in youth. The name was not random. A semicolon ends one part of a sentence and starts a new part. The team used that idea for the feeling of youth love: one story ends, a new one begins.',
      'I worked as an assistant on the shoot. The post credits list: assistants Hải Hà, Tín Nghĩa, Minh Quân, Mai Anh, Kiều Anh.',
      'On Facebook, the album reached 620 reactions, 52 comments and 123 shares (read on the album, Dec 2026). You can view the full set of 17 photos on Facebook.',
    ],
    gallery: ['/images/cham-phay-2.png', '/images/cham-phay-post.png', '/images/cham-phay.png'],
    size: 'small',
  },
  {
    slug: 'khu-hat-binh-minh',
    title: 'Khúc Hát Bình Minh',
    kind: 'Event',
    client: 'Khúc Hát Bình Minh',
    category: 'Event production',
    period: '06/2024 – 09/2024',
    cover: '/images/khuc-hat.png',
    tint: '#1d1d1d',
    summary:
      'Vice Head of the Production Department for a charity concert, leading ten people and every frame of media the event produced.',
    role: ['Team lead', 'Production planning', 'Video direction', 'Photography'],
        deliverables: ['10+ videos (my CV)', '~200 photos edited (my CV)', 'Media production plan'],
    body: [
      'I led ten people and all the media for a charity concert.',
      'As Vice Head of Production, I set the roles, the task assignments and the daily rhythm of a team that had to cover an entire show.',
      'I developed the detailed plans and the ideation for media production, then directed and took part in 10+ videos. My CV also records about 200 photos edited for the programme. So the coverage was both high quality and wide.',
      'The event received a Certificate of Appreciation from the Ho Chi Minh City Association for Victims of Agent Orange/Dioxin.',
    ],
    gallery: ['/images/khuc-hat-singer.png', '/images/certificate.png'],
    size: 'large',
  },
  {
    slug: 'thu-thach-kim-cuong',
    title: 'Thử Thách Kim Cương',
    kind: 'Event',
    client: 'Thử Thách Kim Cương',
    category: 'Event and content',
    period: '2024',
    cover: '/images/new-normal-poster.png',
    tint: '#1b1b1b',
    summary:
      'Creative concepts for product promotional photo albums and videos, plus logistics on the day. Awarded the “Potential Team” prize.',
    role: ['Creative concepts', 'Content production', 'Logistics'],
    deliverables: ['Promotional photo album', 'Promotional videos', 'On-site support', 'More than 600 reactions and 15,000 views (my portfolio)'],
    body: [
      'Product promo albums and videos for a team contest. We took the “Potential Team” prize.',
      'I helped develop the creative concepts for the product promotional photo albums and videos, then joined the competition with the team and handled the logistics on the ground.',
      'Our entry was New Normal, a fashion campaign built on the hashtag #newnormal. The project reached more than 600 reactions and 15,000 views (my portfolio).',
    ],
    gallery: ['/images/new-normal.png', '/images/new-normal-group.png'],
    size: 'small',
  },
  {
    slug: 'khac-xuan',
    title: 'Khắc Xuân',
    kind: 'Event',
    client: 'Khắc Xuân',
    category: 'Event media',
    period: '11/2022 – 02/2023',
    cover: '/images/event.png',
    tint: '#1c1a19',
    summary:
      'Vice Head of the Media Department: stage lighting, LED visuals, sound, and two custom visuals for the show.',
    role: ['Media department lead', 'Technical setup', 'Visual design'],
    deliverables: ['Stage and LED plans', 'Sound setup plan', '2 custom visuals (my CV)', 'Official page: 10K followers, 9.2K likes (official page)'],
    link: 'https://www.facebook.com/TraiXuanNguyenHuuCau',
    linkLabel: 'Official Facebook page',
    body: [
      'I led the media team: stage lighting, LED visuals, sound and two custom visuals.',
      'As Vice Head of Media, I developed the technical setup plans for stage lighting, LED visuals and sound systems.',
      'I checked and compiled the video and audio files for live playback during the event, and designed two custom visuals for the show and the guest presentations (my CV).',
      'The official page, Hội trại xuân truyền thống trường THPT Nguyễn Hữu Cầu, has 10K followers and 9.2K likes in total today (read on the official page, Dec 2026).',
    ],
    gallery: ['/images/stage.png'],
    size: 'small',
  },
]

export const workExperience = projects.filter((p) => p.kind === 'Work experience')
export const projectsAndEvents = projects.filter((p) => p.kind !== 'Work experience')

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)

export const services = [
  {
    title: 'Social media',
    body: 'Content planning, post production and community-facing assets for brands that live on TikTok, Facebook and Instagram.',
  },
  {
    title: 'PR and personal branding',
    body: 'Building a person or a company into a name people recognise, with a clear message and a steady content rhythm.',
  },
  {
    title: 'Content production',
    body: 'Ideation, scripts and the media assets themselves, made with the tools I use every day: CapCut, Premiere Pro, Photoshop and Canva.',
  },
  {
    title: 'Photo and video',
    body: 'Event coverage, campaign shoots and short-form video, from the shot list to the final cut.',
  },
  {
    title: 'Event media',
    body: 'Stage lighting, LED visuals, sound plans and live playback, planned with the production team before the doors open.',
  },
]

/** Public totals read on the channels and posts themselves (Dec 2026). No guessed per-video numbers. Video total: 150+ filmed at SINGO + 10+ at Phan Thanh + 10+ at Khúc Hát Bình Minh, from my CV. */
export const stats = [
  { value: '60.5K', label: 'likes on TikTok @singo.vn' },
  { value: '5,337', label: 'likes on TikTok @shopcare.vn' },
  { value: '170+', label: 'videos filmed or produced in total, from my CV' },
  { value: '10K', label: 'followers on the Hội Trại Xuân official page' },
]

/** Newest first, same order as the work above. */
export const experience = [
  {
    period: '09/2025 to 11/2026',
    title: 'SINGO Agency',
    kind: 'Work experience',
    detail: 'Media Executive',
  },
  {
    period: '05/2025 to 07/2025',
    title: 'Phan Thanh Furniture',
    kind: 'Work experience',
    detail: 'Personal PR Branding Intern',
  },
  {
    period: '06/2024 to 09/2024',
    title: 'Khúc Hát Bình Minh',
    kind: 'Event',
    detail: 'Vice Head of Production Department',
  },
  {
    period: '11/2022 to 02/2023',
    title: 'Khắc Xuân',
    kind: 'Event',
    detail: 'Vice Head of Media Department',
  },
]

export const education = {
  degree: 'Bachelor of Public Relations',
  school: 'VLU',
  period: '2022 to 2026',
  note: 'Partial full-program scholarship',
}

export const tools = ['CapCut', 'Canva', 'Premiere Pro', 'Photoshop', 'Google Docs', 'Google Sheets', 'ChatGPT', 'Claude']

/** Personal work sits after the client work. Highland Coffee is a personal project. */
export const personalWork = {
  highland: {
    title: 'Highland Coffee',
    note: 'A personal design project. Not part of any client or event.',
    images: ['/images/highland-1.png', '/images/highland-2.png', '/images/highland-3.png'],
  },
  photos: [
    '/images/photo-1.png',
    '/images/photo-2.png',
    '/images/photo-3.png',
    '/images/highland-4.png',
    '/images/highland-5.png',
    '/images/highland-6.png',
  ],
}
