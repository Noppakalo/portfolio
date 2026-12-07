export interface Skill {
  name: string
  icon: string
  /** Alternate logo for dark mode when the brand ships a light variant */
  darkIcon?: string
}

export interface SkillGroup {
  title: string
  skills: Skill[]
}

export interface Job {
  company: string
  position: string
  period: string
  description: string
  icon: string
}

export type ProjectType = 'WordPress' | 'Custom Code'

export interface Project {
  name: string
  url: string
  image: string
  type: ProjectType
  description: string
}

export interface ContactLink {
  label: string
  value: string
  href: string
  icon: string
  /** Brand color for single-color icons */
  iconClass?: string
}

export const profile = {
  name: 'นพเก้า วุฒิไพศาลกุล',
  nickname: 'Oatz',
  role: 'Frontend Developer',
  url: 'https://portfolio.u5711011802038.workers.dev',
  photo: '/profile.webp',
  summary:
    'Frontend Developer ที่มีประสบการณ์ด้าน Graphic Design และ Development กว่า 7 ปี เลยเข้าใจทั้งงานดีไซน์และงานโค้ด ถนัดเปลี่ยน UX/UI ให้เป็นเว็บไซต์ที่ใช้งานได้จริง ทั้งเขียนเองด้วย Vue / Nuxt และทำบน WordPress'
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Graphic Design',
    skills: [
      { name: 'Adobe Photoshop', icon: 'i-logos-adobe-photoshop' },
      { name: 'Adobe Illustrator', icon: 'i-logos-adobe-illustrator' }
    ]
  },
  {
    title: 'Development',
    skills: [
      { name: 'HTML', icon: 'i-logos-html-5' },
      { name: 'CSS', icon: 'i-logos-css-3' },
      { name: 'JavaScript', icon: 'i-logos-javascript' },
      { name: 'TypeScript', icon: 'i-logos-typescript-icon' },
      { name: 'Vue.js', icon: 'i-logos-vue' },
      { name: 'Nuxt UI', icon: 'i-logos-nuxt-icon' },
      { name: 'Vite', icon: 'i-logos-vitejs' },
      { name: 'Tailwind CSS', icon: 'i-logos-tailwindcss-icon' },
      { name: 'Node.js', icon: 'i-logos-nodejs-icon' },
      { name: 'Express.js', icon: 'i-simple-icons-express' },
      { name: 'NestJS', icon: 'i-logos-nestjs' },
      { name: 'Hono', icon: 'i-logos-hono' },
      { name: 'pnpm', icon: 'i-logos-pnpm' },
      { name: 'Git', icon: 'i-logos-git-icon' },
      { name: 'GitHub', icon: 'i-simple-icons-github' },
      { name: 'GitLab', icon: 'i-logos-gitlab-icon' }
    ]
  },
  {
    title: 'AI Tools',
    skills: [
      { name: 'Claude', icon: 'i-logos-claude-icon' },
      { name: 'Antigravity', icon: 'i-logos-antigravity' },
      { name: 'Codex', icon: 'i-logos-codex', darkIcon: 'i-logos-codex-dark' }
    ]
  },
  {
    title: 'CMS',
    skills: [
      { name: 'WordPress', icon: 'i-simple-icons-wordpress' },
      { name: 'EmDash', icon: 'i-custom-emdash' }
    ]
  }
]

export const jobs: Job[] = [
  {
    company: 'บริษัท อินไซต์ เอ็กซ์ จำกัด',
    position: 'Frontend Developer',
    period: 'ม.ค. 2568 – ปัจจุบัน',
    description:
      'พัฒนาเว็บไซต์ตาม UX/UI ที่ออกแบบให้ลูกค้า ทั้งบน WordPress และเขียนเองด้วย HTML, CSS, JavaScript, TypeScript ร่วมกับ Vite, Vue.js และ Tailwind CSS รวมถึงพัฒนา API ฝั่ง Backend ด้วย Hono.js และ NestJS',
    icon: 'i-lucide-code-xml'
  },
  {
    company: 'บริษัท ซาวด์ดีดี กรุ๊ป จำกัด',
    position: 'Digital Marketing',
    period: 'เม.ย. 2562 – ธ.ค. 2567',
    description:
      'ออกแบบแบนเนอร์โปรโมชัน หน้าเว็บไซต์ และสื่อโซเชียล โพสต์ Facebook และบรอดแคสต์ LINE ถ่ายภาพและไดคัทสินค้า ทำสื่อหน้าร้าน และปรับแต่งเว็บไซต์ WordPress ด้วย CSS',
    icon: 'i-lucide-megaphone'
  },
  {
    company: 'บริษัท ไอที ซิตี้ จำกัด (มหาชน)',
    position: 'Graphic Designer',
    period: 'ม.ค. 2561 – มี.ค. 2562',
    description: 'ออกแบบกราฟิกและแบนเนอร์โปรโมชันสินค้าไอที',
    icon: 'i-lucide-palette'
  },
  {
    company: 'บริษัท ควอลิตี้ เอ็กซ์เพรส จำกัด',
    position: 'Graphic Designer',
    period: 'ม.ค. 2561 – มี.ค. 2561',
    description: 'ออกแบบแบนเนอร์โปรโมชันทัวร์เรือสำราญ และออกบูธขายแพ็กเกจทัวร์',
    icon: 'i-lucide-ship'
  },
  {
    company: 'บริษัท เมเจอร์ ซีนีเพล็กซ์ กรุ้ป จำกัด (มหาชน)',
    position: 'Digital Marketing (ฝึกงาน)',
    period: 'ก.ย. 2560 – พ.ย. 2560',
    description: 'นักศึกษาฝึกงาน ทำกราฟิกและตัดต่อวิดีโอให้ CMT Major',
    icon: 'i-lucide-clapperboard'
  }
]

export const contacts: ContactLink[] = [
  {
    label: 'โทร',
    value: '062-727-2226',
    href: 'tel:0627272226',
    icon: 'i-lucide-phone',
    iconClass: 'text-emerald-500'
  },
  {
    label: 'อีเมล',
    value: 'u5711011802038@gmail.com',
    href: 'mailto:u5711011802038@gmail.com',
    icon: 'i-logos-google-gmail'
  },
  {
    label: 'LINE',
    value: 'Oatz.ys',
    href: 'https://line.me/ti/p/~Oatz.ys',
    icon: 'i-simple-icons-line',
    iconClass: 'text-[#06C755]'
  },
  {
    label: 'Facebook',
    value: 'OatzNpk',
    href: 'https://www.facebook.com/OatzNpk',
    icon: 'i-logos-facebook'
  },
  {
    label: 'GitHub',
    value: 'Noppakalo',
    href: 'https://github.com/Noppakalo',
    icon: 'i-simple-icons-github'
  }
]

export const projectTypeIcon: Record<ProjectType, string> = {
  WordPress: 'i-simple-icons-wordpress',
  'Custom Code': 'i-lucide-code-xml'
}

export const projects: Project[] = [
  {
    name: 'InsightX',
    url: 'https://insightx.in.th/',
    image: '/projects/insightx.webp',
    type: 'Custom Code',
    description: 'เว็บไซต์บริษัทเอเจนซีการตลาดดิจิทัล'
  },
  {
    name: 'SoundDD.shop',
    url: 'https://www.sounddd.shop/',
    image: '/projects/sounddd.webp',
    type: 'WordPress',
    description: 'ร้านค้าออนไลน์เครื่องเสียงและระบบภาพ'
  },
  {
    name: 'ตำรับโอสถ',
    url: 'https://tamraposotshop.com',
    image: '/projects/tamraposot.webp',
    type: 'WordPress',
    description: 'เว็บขายผลิตภัณฑ์สมุนไพรไทย'
  },
  {
    name: 'WebProThai',
    url: 'https://webprothai.com/',
    image: '/projects/webprothai.webp',
    type: 'WordPress',
    description: 'เว็บไซต์บริการรับทำเว็บไซต์'
  },
  {
    name: 'Amata Rental',
    url: 'https://amatarental.com/',
    image: '/projects/amatarental.webp',
    type: 'WordPress',
    description: 'บริการเช่ารถกระเช้าและเครื่องจักร ชลบุรี'
  },
  {
    name: 'Sky Master',
    url: 'https://skymaster.co.th/',
    image: '/projects/skymaster.webp',
    type: 'WordPress',
    description: 'บริการเช่ารถกระเช้าและเครื่องจักรหลายประเภท'
  },
  {
    name: 'PTN Global Trading',
    url: 'https://ptnglobaltrading.com/',
    image: '/projects/ptnglobal.webp',
    type: 'WordPress',
    description: 'จำหน่ายวัสดุก่อสร้าง ส่งตรงถึงหน้างาน'
  }
]
