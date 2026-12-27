# เว็บรวมโปรเจกต์ / โค้ด / ไอเดีย

## เปิดใช้งาน
ดับเบิลคลิก `index.html` เปิดในเบราว์เซอร์ได้เลย ไม่ต้องติดตั้งอะไร

## เพิ่มหรือแก้รายการ
มี 2 วิธี

1. **ในหน้าเว็บ**: กดเมนู `⋯` มุมขวาบน → `เพิ่มรายการ` หรือคลิกการ์ดแล้วกด `แก้ไข` / `ลบ`
   การแก้ไขจะเก็บไว้ในเบราว์เซอร์ก่อน (จะมีแถบแจ้งเตือนขึ้น)
   กด `ดาวน์โหลด data.js` แล้วเอาไฟล์ที่ได้มา **วางทับ** `data.js` ในโฟลเดอร์นี้ เพื่อบันทึกถาวร
2. **แก้ไฟล์ตรง ๆ**: เปิด `data.js` ด้วย VS Code หรือ Notepad ด้านบนไฟล์มีคำอธิบายแต่ละช่อง

## ประเภทรายการ
- `project` โปรเจกต์ / ระบบที่ทำ
- `code` โค้ดสั้น ๆ ที่ใช้บ่อย (มีปุ่มคัดลอก)
- `idea` ไอเดียที่อยากทำ

## ฟีเจอร์
ค้นหา (กด `/`), กรองตามประเภท, สลับแบบการ์ด/รายการ, หาโปรเจกต์ใหม่จาก GitHub (เมนู `⋯`), โหมดมืด

## ดูออนไลน์
https://saksit-udtc.github.io/portfolio/ (GitHub Pages จาก branch `main`)

เป็นเว็บ static ล้วน แก้ `data.js` แล้ว push ขึ้น `main` เว็บจะอัปเดตเองภายในไม่กี่นาที

## สแกนหาโปรเจกต์ใหม่อัตโนมัติ
GitHub Actions (`.github/workflows/scan.yml`) รันทุกวัน 06:00 น. หรือกด Run workflow เองได้ที่แท็บ Actions
สแกน GitHub, Vercel, Netlify, Cloudflare (Pages และ Workers) และ subdomain ของ udontech.ac.th แล้วเขียนผลลง `discovered.json`
ปุ่ม `⋯ → หาโปรเจกต์ใหม่` บนเว็บจะอ่านไฟล์นี้ (token ไม่อยู่ในเว็บ)

ตั้ง secret ที่ Settings → Secrets and variables → Actions:
- `VERCEL_TOKEN` (สร้างที่ vercel.com/account/tokens)
- `NETLIFY_TOKEN` (สร้างที่ app.netlify.com/user/applications)
- `CLOUDFLARE_API_TOKEN` และ `CLOUDFLARE_ACCOUNT_ID` ตัวเดียวกับที่ใช้ deploy ต้องมีสิทธิ์ Cloudflare Pages และเพิ่ม Workers Scripts: Read ถ้าอยากให้เห็น Workers ด้วย
- `GH_SCAN_TOKEN` ไม่บังคับ ใช้เมื่ออยากให้เห็น repo private ด้วย

แก้รายชื่อ subdomain ที่จะตรวจได้ใน `scan.config.json` เช่น `{"subdomains": ["homecoming", "qa-ems"]}`
