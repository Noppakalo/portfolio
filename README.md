# Portfolio

เว็บ Portfolio ส่วนตัวของ **นพเก้า วุฒิไพศาลกุล (Oatz)** — Frontend Developer

หน้าเดียว (single page) แบ่งเป็น Hero, Skills, Experience และ Projects

## Tech Stack

- [Nuxt 4](https://nuxt.com) + Vue 3 (TypeScript strict)
- [Nuxt UI v4](https://ui.nuxt.com) + Tailwind CSS v4
- [@nuxt/fonts](https://fonts.nuxt.com) — ฟอนต์ K2D (รองรับภาษาไทย)
- Iconify: `lucide`, `logos`, `simple-icons` + custom icons
- ESLint + Prettier

## เริ่มต้นใช้งาน

ต้องมี Node.js และ [pnpm](https://pnpm.io)

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

## Scripts

| คำสั่ง           | ทำอะไร                                 |
| ---------------- | -------------------------------------- |
| `pnpm dev`       | รัน dev server                         |
| `pnpm build`     | build สำหรับ production (SSR)          |
| `pnpm generate`  | สร้าง static site ไว้ที่ `.output/public` |
| `pnpm preview`   | ดูผล build บนเครื่อง                    |
| `pnpm lint`      | เช็กโค้ดด้วย ESLint                    |
| `pnpm format`    | จัด format ด้วย Prettier               |
| `pnpm typecheck` | เช็ก type ด้วย vue-tsc                 |

## โครงสร้าง

```
app/
├── app.vue              # layout หลัก + SEO meta
├── app.config.ts        # ปรับ theme ของ Nuxt UI (spacing/leading ให้เหมาะกับภาษาไทย)
├── assets/
│   ├── css/main.css
│   └── icons/           # custom icons (prefix: custom)
├── components/          # AppHeader, HeroSection, SkillsSection, ExperienceSection, ProjectsSection
└── data/profile.ts      # ข้อมูลทั้งหมดบนเว็บ
public/
├── profile.webp
└── projects/            # รูป screenshot ผลงาน
```

## แก้เนื้อหา

ข้อมูลทั้งหมด (โปรไฟล์, skills, ประสบการณ์, ผลงาน, ช่องทางติดต่อ) อยู่ใน `app/data/profile.ts` ไฟล์เดียว แก้ที่นี่แล้วหน้าเว็บเปลี่ยนตามเลย — ไม่ต้องแตะ component

รูปผลงานใส่ไว้ใน `public/projects/` แล้วอ้างอิง path ใน field `image`
