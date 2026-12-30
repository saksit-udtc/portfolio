/*
  ข้อมูลของเว็บรวมโปรเจกต์ / โค้ด / ไอเดีย
  ---------------------------------------------------------------
  แก้ไฟล์นี้ได้ตรง ๆ หรือกดปุ่ม "+ เพิ่มรายการ" ในหน้าเว็บ แล้วกด "ดาวน์โหลด data.js"
  เอาไฟล์ที่ได้มาวางทับไฟล์นี้

  type   : "project" (โปรเจกต์) | "code" (โค้ด) | "idea" (ไอเดีย)
  status : "ใช้งานจริง" | "กำลังทำ" | "เสร็จแล้ว" | "พักไว้" | "ไอเดีย"
  links  : [{ label: "GitHub", url: "https://..." }]
  folder : ที่อยู่โฟลเดอร์ในเครื่อง (ไม่บังคับ)
  code   : { lang: "js", content: "..." }  ใช้กับ type "code"
*/
window.PORTFOLIO = {
  "owner": {
    "name": "ศักดิ์สิทธิ์",
    "tagline": "รวมโปรเจกต์ โค้ด และไอเดียที่เคยทำไว้ทั้งหมด ในที่เดียว",
    "about": "ครูสาย IT วิทยาลัยเทคนิคอุดรธานี ชอบสร้างระบบมาใช้งานจริง ตั้งแต่งานบุคคล การเงิน ประกันคุณภาพ ไปจนถึงสื่อการสอนและเกมการศึกษา",
    "links": [
      {
        "label": "GitHub",
        "url": "https://github.com/saksit-udtc"
      }
    ],
    "github": "saksit-udtc"
  },
  "items": [
    {
      "id": "school-universe-3d-ระบบบริหารจัดการโรงเร",
      "type": "project",
      "title": "School Universe 3D — ระบบบริหารจัดการโรงเรียนเสมือนจริง 3 มิติ",
      "summary": "",
      "description": "",
      "status": "ใช้งานจริง",
      "stack": [
        "Vercel"
      ],
      "tags": [
        "Vercel"
      ],
      "links": [
        {
          "label": "เว็บ",
          "url": "https://school-universe-3d.vercel.app"
        }
      ],
      "date": "ธ.ค. 2569",
      "featured": false
    },
    {
      "id": "udtc-3d",
      "type": "project",
      "title": "สื่อการสอน 3 มิติ วิทยาลัยเทคนิคอุดรธานี",
      "summary": "รวมสื่อการสอนและบทเรียน 3 มิติ วิทยาลัยเทคนิคอุดรธานี",
      "description": "",
      "status": "ใช้งานจริง",
      "stack": [
        "Cloudflare Pages"
      ],
      "tags": [
        "Cloudflare"
      ],
      "links": [
        {
          "label": "เว็บ",
          "url": "https://udtc-3d.pages.dev"
        }
      ],
      "date": "ธ.ค. 2569",
      "featured": false
    },
    {
      "id": "classroomflow-2",
      "type": "project",
      "title": "ClassroomFlow",
      "summary": "สร้างห้องเรียน Google Classroom ทั้งภาคเรียนจากไฟล์ที่อัปโหลด",
      "description": "",
      "status": "ใช้งานจริง",
      "stack": [
        "Vercel"
      ],
      "tags": [
        "Vercel"
      ],
      "links": [
        {
          "label": "เว็บ",
          "url": "https://classroomflow-v2.vercel.app"
        }
      ],
      "date": "ธ.ค. 2569",
      "featured": false
    },
    {
      "id": "quiz-app-udtc",
      "type": "project",
      "title": "ระบบข้อสอบออนไลน์",
      "summary": "ระบบข้อสอบออนไลน์สำหรับสถานศึกษา",
      "description": "",
      "status": "ใช้งานจริง",
      "stack": [
        "Netlify"
      ],
      "tags": [
        "Netlify"
      ],
      "links": [
        {
          "label": "เว็บ",
          "url": "https://quiz-app-udtc.netlify.app"
        }
      ],
      "date": "ต.ค. 2569",
      "featured": false
    },
    {
      "id": "quizsystem2",
      "type": "project",
      "title": "ระบบแบบทดสอบ | ว.ท.อุดรธานี",
      "summary": "",
      "description": "",
      "status": "ใช้งานจริง",
      "stack": [
        "Netlify"
      ],
      "tags": [
        "Netlify"
      ],
      "links": [
        {
          "label": "เว็บ",
          "url": "https://quizsystem2.netlify.app"
        }
      ],
      "date": "ก.ค. 2569",
      "featured": false
    },
    {
      "id": "udtc-admission",
      "type": "project",
      "title": "UDTC-Admission : รับสมัครนักศึกษาใหม่",
      "summary": "",
      "description": "",
      "status": "ใช้งานจริง",
      "stack": [],
      "tags": [
        "udontech.ac.th"
      ],
      "links": [
        {
          "label": "เว็บ",
          "url": "https://admission.udontech.ac.th"
        }
      ],
      "date": "",
      "featured": false
    },
    {
      "id": "neaft69",
      "type": "project",
      "title": "NEAFT69",
      "summary": "",
      "description": "",
      "status": "ใช้งานจริง",
      "stack": [],
      "tags": [
        "udontech.ac.th"
      ],
      "links": [
        {
          "label": "เว็บ",
          "url": "https://neaft69.udontech.ac.th"
        }
      ],
      "date": "",
      "featured": false
    },
    {
      "id": "shorturl",
      "type": "project",
      "title": "ระบบย่อลิงก์ (Short URL)",
      "summary": "ย่อลิงก์ของวิทยาลัย พร้อม QR Code ระบบสมาชิก และลิงก์ชั่วคราว 7 วัน",
      "description": "สร้างลิงก์สั้นได้ทันทีโดยไม่ต้องล็อกอิน (ลิงก์หมดอายุใน 7 วัน) สมาชิกเก็บลิงก์ถาวรและทำ QR Code ได้",
      "status": "ใช้งานจริง",
      "stack": [
        "Next.js 14",
        "Neon Postgres",
        "Vercel"
      ],
      "tags": [
        "เว็บแอป",
        "วิทยาลัย",
        "QR Code"
      ],
      "links": [
        {
          "label": "เว็บ",
          "url": "https://shorturl-udtc.vercel.app"
        }
      ],
      "date": "ต.ค. 2569",
      "featured": true
    },
    {
      "id": "qr-studio",
      "type": "project",
      "title": "QR Studio",
      "summary": "สร้าง QR Code แบบ Dynamic เปลี่ยนปลายทางทีหลังได้ พร้อมสถิติการสแกน",
      "description": "รองรับ QR หลายประเภท เช่น ลิงก์ ไฟล์ Wi-Fi และนามบัตร",
      "status": "ใช้งานจริง",
      "stack": [
        "Nuxt",
        "Vercel"
      ],
      "tags": [
        "เว็บแอป",
        "QR Code"
      ],
      "links": [
        {
          "label": "เว็บ",
          "url": "https://qr-studio-fawn.vercel.app"
        }
      ],
      "date": "ก.ย. 2569"
    },
    {
      "id": "qa-ems",
      "type": "project",
      "title": "QA-EMS ระบบจัดการหลักฐานประกันคุณภาพ",
      "summary": "ระบบเก็บหลักฐานงานประกันคุณภาพการศึกษา ติดตั้งบนเซิร์ฟเวอร์ของวิทยาลัยเอง",
      "description": "Self-hosted ด้วย Docker บนเซิร์ฟเวอร์ Linux ภายใน เปิดใช้จากอินเทอร์เน็ตผ่าน Cloudflare Tunnel โดยไม่ต้องเปิดพอร์ตที่เราเตอร์",
      "status": "ใช้งานจริง",
      "stack": [
        "React",
        "Vite",
        "TypeScript",
        "Express",
        "Prisma",
        "PostgreSQL",
        "MinIO",
        "Docker",
        "Cloudflare Tunnel"
      ],
      "tags": [
        "เว็บแอป",
        "วิทยาลัย",
        "ประกันคุณภาพ",
        "Self-hosted"
      ],
      "links": [
        {
          "label": "เว็บ",
          "url": "https://qa-ems.udontech.ac.th"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/saksit-udtc/QA-EMS-WEB"
        }
      ],
      "folder": "D:\\QA-EMS-WEB",
      "date": "ส.ค. 2569",
      "featured": true
    },
    {
      "id": "homecoming",
      "type": "project",
      "title": "ระบบจองโต๊ะงานคืนสู่เหย้า",
      "summary": "จองโต๊ะตามผังงาน แนบสลิป ตรวจสอบ และเช็กอินด้วย QR พร้อมร้านขายของที่ระลึก",
      "description": "ศิษย์เก่าเลือกโต๊ะจากผังงาน แนบสลิปโอนเงิน แอดมินตรวจสลิป ออก QR เช็กอินหน้างาน มีเวอร์ชัน Supabase บน Vercel และเวอร์ชัน Docker ที่เพิ่มร้านของที่ระลึกและสต็อกสินค้า",
      "status": "ใช้งานจริง",
      "stack": [
        "Next.js",
        "TypeScript",
        "Supabase",
        "Prisma",
        "PostgreSQL",
        "Docker"
      ],
      "tags": [
        "เว็บแอป",
        "วิทยาลัย",
        "จองโต๊ะ",
        "ร้านค้า"
      ],
      "links": [
        {
          "label": "เว็บ",
          "url": "https://homecoming.udontech.ac.th"
        },
        {
          "label": "เวอร์ชัน Vercel",
          "url": "https://alumni-app-gamma.vercel.app"
        },
        {
          "label": "GitHub (alumni-system)",
          "url": "https://github.com/saksit-udtc/alumni-system"
        }
      ],
      "date": "ส.ค. 2569",
      "featured": true
    },
    {
      "id": "udtc-3d-map",
      "type": "project",
      "title": "แผนที่ 3 มิติ วิทยาลัยเทคนิคอุดรธานี",
      "summary": "แผนที่วิทยาลัยแบบ 3D หมุนดูได้ คลิกดูข้อมูลอาคารแต่ละหลัง",
      "status": "ใช้งานจริง",
      "stack": [
        "TypeScript",
        "3D",
        "Vercel",
        "Cloudflare Workers"
      ],
      "tags": [
        "เว็บแอป",
        "วิทยาลัย",
        "3D"
      ],
      "links": [
        {
          "label": "เว็บ",
          "url": "https://udtc-3d-map.vercel.app"
        },
        {
          "label": "เว็บ (Cloudflare)",
          "url": "https://udtc-3d-map.saksit-82d.workers.dev"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/saksit-udtc/udtc-3d-map"
        }
      ],
      "date": "ธ.ค. 2569",
      "featured": true
    },
    {
      "id": "classroomflow",
      "type": "project",
      "title": "ClassroomFlow",
      "summary": "ระบบสร้างห้องเรียนอัตโนมัติ จากตารางสอน ใบความรู้ ใบงาน และแบบฝึกหัด",
      "description": "นำเข้าไฟล์ ZIP แล้วจัดห้องเรียน หัวข้อ ใบความรู้ ใบงาน และแบบฝึกหัดให้อัตโนมัติ",
      "status": "กำลังทำ",
      "stack": [
        "Vercel"
      ],
      "tags": [
        "การสอน",
        "เว็บแอป"
      ],
      "links": [
        {
          "label": "เว็บ",
          "url": "https://classroomflow.vercel.app"
        }
      ],
      "date": "ต.ค. 2569"
    },
    {
      "id": "eslip",
      "type": "project",
      "title": "e-Slip ระบบสลิปเงินเดือน",
      "summary": "บุคลากรดูสลิปรายเดือนด้วยรหัส + PIN งานการเงินนำเข้าไฟล์ Excel เงินเดือน",
      "description": "ระบบสองบทบาท บุคลากรดูสลิป แอดมินงานการเงินนำเข้า Excel เงินเดือนข้าราชการและพนักงานราชการ มีทั้งเวอร์ชัน Vercel และ Netlify",
      "status": "ใช้งานจริง",
      "stack": [
        "Next.js",
        "Firebase",
        "Vercel",
        "Netlify"
      ],
      "tags": [
        "เว็บแอป",
        "งานการเงิน",
        "เงินเดือน"
      ],
      "links": [
        {
          "label": "เว็บ (Vercel)",
          "url": "https://eslip-udontech.vercel.app"
        },
        {
          "label": "เว็บ (Netlify v2)",
          "url": "https://udtc-slip-v2.netlify.app"
        },
        {
          "label": "v1",
          "url": "https://udtc-eslip-v1.netlify.app"
        }
      ],
      "date": "ส.ค. 2569"
    },
    {
      "id": "udtc-time",
      "type": "project",
      "title": "UDTC Time ระบบบันทึกเวลาเข้างาน",
      "summary": "สแกนเข้างานด้วยการยืนยันใบหน้าและพิกัด GPS",
      "status": "ใช้งานจริง",
      "stack": [
        "Netlify"
      ],
      "tags": [
        "เว็บแอป",
        "งานบุคคล",
        "วิทยาลัย"
      ],
      "links": [
        {
          "label": "เว็บ v2",
          "url": "https://udtc-time-v2.netlify.app"
        },
        {
          "label": "v1",
          "url": "https://udtc-time.netlify.app"
        }
      ]
    },
    {
      "id": "udtc-finance",
      "type": "project",
      "title": "ระบบการเงินและงบประมาณ",
      "summary": "แดชบอร์ดการเบิกจ่าย ใบแจ้งโอนจัดสรร ทะเบียนคุมค่าวัสดุ และบันทึกขอเบิก GFMIS",
      "status": "ใช้งานจริง",
      "stack": [
        "HTML",
        "JavaScript",
        "Netlify"
      ],
      "tags": [
        "งานการเงิน",
        "วิทยาลัย"
      ],
      "links": [
        {
          "label": "เว็บ",
          "url": "https://udtc-finance.netlify.app"
        },
        {
          "label": "ระบบงานการเงินและบัญชี",
          "url": "https://udtc-systems.netlify.app"
        }
      ]
    },
    {
      "id": "skill-finance",
      "type": "project",
      "title": "ระบบบัญชีรับ-จ่าย งานประชุมวิชาการ อวท. ภาคอีสาน ครั้งที่ 36",
      "summary": "บันทึกรับ-จ่าย สมุดรายวัน งบประมาณรายฝ่ายและรายทักษะการแข่งขัน 71 ทักษะ พร้อมรายงานทะเบียนคุมเงิน",
      "description": "มีแดชบอร์ด สรุปตามหมวด/ฝ่าย พิมพ์ทะเบียนคุมเงิน และสำรอง/กู้คืนข้อมูล",
      "status": "ใช้งานจริง",
      "stack": [
        "HTML",
        "JavaScript",
        "Netlify"
      ],
      "tags": [
        "งานการเงิน",
        "วิทยาลัย"
      ],
      "links": [
        {
          "label": "เว็บ",
          "url": "https://skill-finance-udtc.netlify.app"
        }
      ],
      "date": "ธ.ค. 2569"
    },
    {
      "id": "budget-register",
      "type": "project",
      "title": "ทะเบียนคุมเงินงบประมาณ",
      "summary": "ทะเบียนคุมเงินงบประมาณรายปี เก็บข้อมูลในเบราว์เซอร์ ดูอย่างเดียวหรือใส่รหัสเพื่อแก้ไข",
      "status": "ใช้งานจริง",
      "stack": [
        "HTML",
        "IndexedDB",
        "Netlify"
      ],
      "tags": [
        "งานการเงิน",
        "ออฟไลน์"
      ],
      "links": [
        {
          "label": "งปม. 2570",
          "url": "https://budget-udtc-2570.netlify.app"
        },
        {
          "label": "งปม. 2569",
          "url": "https://budget-udtc.netlify.app"
        }
      ]
    },
    {
      "id": "fpo-members",
      "type": "project",
      "title": "ระบบบัญชีประวัติการเบิกจ่ายสมาชิก ฌพอ.",
      "summary": "ข้อมูลรับ-จ่ายของสมาชิกฌาปนกิจสงเคราะห์เพื่อนอาชีวศึกษา พ.ศ. 2563–2569",
      "status": "ใช้งานจริง",
      "stack": [
        "HTML",
        "Netlify"
      ],
      "tags": [
        "งานการเงิน"
      ],
      "links": [
        {
          "label": "เว็บ",
          "url": "https://fpo-udtc-members.netlify.app"
        }
      ]
    },
    {
      "id": "salary-raise",
      "type": "project",
      "title": "ระบบคำนวณเลื่อนเงินเดือนครู",
      "summary": "เว็บแอปฝ่ายบุคคล คำนวณการเลื่อนเงินเดือนข้าราชการครูและบุคลากรทางการศึกษา",
      "description": "แปลงมาจาก Excel และ Streamlit เดิม ล็อกอินสองบทบาท แพ็กเป็น .exe และเปิดใช้ผ่าน LAN ได้",
      "status": "ใช้งานจริง",
      "stack": [
        "Flask",
        "Vanilla JS",
        "SQLite",
        "PyInstaller"
      ],
      "tags": [
        "เว็บแอป",
        "งานบุคคล",
        "เงินเดือน"
      ],
      "links": []
    },
    {
      "id": "legal-log",
      "type": "project",
      "title": "ระบบเก็บ Log ตามกฎหมาย (mtc-log)",
      "summary": "รับ IPFIX และ syslog จากเราเตอร์ เก็บ log รายวันแบบตรวจสอบความสมบูรณ์ได้ ตาม พ.ร.บ. คอมพิวเตอร์",
      "description": "บีบอัดและเชื่อมโซ่ hash รายวัน ตรวจความสมบูรณ์ได้จากหน้าเว็บ ลบอัตโนมัติตามอายุเก็บ มีบัญชีผู้ใช้รายคน (admin / auditor), บันทึกการเข้าถึง, ตรวจนาฬิกาเทียบ NTP และส่งออก ZIP เพื่อส่งเจ้าหน้าที่",
      "status": "ใช้งานจริง",
      "stack": [
        "Python",
        "Docker",
        "MikroTik",
        "IPFIX",
        "Syslog"
      ],
      "tags": [
        "เครือข่าย",
        "Security",
        "Self-hosted",
        "วิทยาลัย"
      ],
      "links": [],
      "date": "พ.ย. 2569",
      "note": "repo ส่วนตัว"
    },
    {
      "id": "mikrotik-manager",
      "type": "project",
      "title": "Mikrotik Manager (VLAN / WAN Monitor)",
      "summary": "เว็บมอนิเตอร์การใช้งานต่อ VLAN และ WAN ของเราเตอร์ MikroTik พร้อมกราฟและรายงาน",
      "description": "ดึงข้อมูลจาก RouterOS REST API ทุกนาที แสดงความเร็วต่อ VLAN / WAN, สถานะลิงก์, ผู้ใช้ Hotspot ออนไลน์, รายงานรายชั่วโมง/รายวันพร้อมส่งออก CSV และหน้าแนะนำการแบ่ง VLAN ไปออก WAN แต่ละเส้น มีผู้ใช้ 3 ระดับสิทธิ์และ audit log",
      "status": "ใช้งานจริง",
      "stack": [
        "Python",
        "PostgreSQL",
        "Docker",
        "RouterOS API"
      ],
      "tags": [
        "เครือข่าย",
        "Self-hosted",
        "วิทยาลัย"
      ],
      "links": [],
      "date": "พ.ย. 2569",
      "note": "repo ส่วนตัว",
      "featured": true
    },
    {
      "id": "wifi",
      "type": "project",
      "title": "UDONTECH WIFI ลงทะเบียนใช้งาน Wi-Fi",
      "summary": "หน้าลงทะเบียนขอใช้อินเทอร์เน็ต พร้อมหน้าผู้ดูแลอนุมัติ",
      "status": "ใช้งานจริง",
      "stack": [
        "Netlify"
      ],
      "tags": [
        "เครือข่าย",
        "วิทยาลัย"
      ],
      "links": [
        {
          "label": "ลงทะเบียน",
          "url": "https://udontech-wifi-register.netlify.app"
        },
        {
          "label": "ผู้ดูแล",
          "url": "https://udontech-wifi-admin.netlify.app"
        }
      ]
    },
    {
      "id": "mikrotik-udtc",
      "type": "project",
      "title": "เว็บศูนย์ MikroTik วิทยาลัยเทคนิคอุดรธานี",
      "summary": "เว็บไซต์หลักสูตรและกิจกรรม MikroTik ของวิทยาลัย",
      "status": "ใช้งานจริง",
      "stack": [
        "Netlify"
      ],
      "tags": [
        "เครือข่าย",
        "วิทยาลัย"
      ],
      "links": [
        {
          "label": "เว็บ",
          "url": "https://mikrotik-udtc.netlify.app"
        }
      ]
    },
    {
      "id": "vcop",
      "type": "project",
      "title": "ภาพรวมข้อมูลนักศึกษา (ศูนย์เครือข่ายกำลังคนอาชีวศึกษา)",
      "summary": "ติดตามรายชื่อนักศึกษาที่กรอกข้อมูลในระบบศูนย์กำลังคนอาชีวศึกษา",
      "status": "ใช้งานจริง",
      "stack": [
        "Netlify"
      ],
      "tags": [
        "วิทยาลัย",
        "ข้อมูล"
      ],
      "links": [
        {
          "label": "เว็บ",
          "url": "https://vcopudtc.netlify.app"
        }
      ]
    },
    {
      "id": "tuition-guide",
      "type": "project",
      "title": "คู่มือคำนวณค่าลงทะเบียนเรียน สอศ.",
      "summary": "สรุปหลักเกณฑ์หน่วยกิต ค่าลงทะเบียน และเงินบำรุงการศึกษา เพื่อออกแบบระบบทะเบียน",
      "status": "เสร็จแล้ว",
      "stack": [
        "HTML"
      ],
      "tags": [
        "เอกสาร",
        "วิทยาลัย"
      ],
      "links": [
        {
          "label": "เว็บ",
          "url": "https://fancy-flan-61ffc0.netlify.app"
        }
      ]
    },
    {
      "id": "timetable",
      "type": "project",
      "title": "ตารางเรียน UDTC",
      "summary": "หน้าเว็บตารางเรียน/ตารางสอนของวิทยาลัย",
      "status": "เสร็จแล้ว",
      "stack": [
        "HTML"
      ],
      "tags": [
        "วิทยาลัย"
      ],
      "links": [
        {
          "label": "GitHub",
          "url": "https://github.com/saksit-udtc/timetable-udtc"
        }
      ],
      "date": "ต.ค. 2569"
    },
    {
      "id": "quiz-app",
      "type": "project",
      "title": "ระบบข้อสอบออนไลน์",
      "summary": "ครูสร้างชุดข้อสอบ ส่งลิงก์ให้นักเรียนเข้าสอบ มีหลายเวอร์ชันที่ใช้ในแต่ละวิชา",
      "description": "รวมทั้งชุดสอบวิชาเทคโนโลยีการจัดการฐานข้อมูล 31901-2007",
      "status": "ใช้งานจริง",
      "stack": [
        "Vercel",
        "Netlify"
      ],
      "tags": [
        "การสอน",
        "ข้อสอบ"
      ],
      "links": [
        {
          "label": "เว็บ",
          "url": "https://quiz-app-udtc.vercel.app"
        },
        {
          "label": "ITUDTC Quiz",
          "url": "https://itudtc-quiz.netlify.app"
        },
        {
          "label": "quiz-v02",
          "url": "https://quiz-v02.netlify.app"
        },
        {
          "label": "วิชาฐานข้อมูล",
          "url": "https://rung2569.netlify.app"
        }
      ],
      "date": "ก.ค. 2569"
    },
    {
      "id": "ip-calc",
      "type": "project",
      "title": "ข้อสอบคำนวณ IP Address และ Subnet Mask",
      "summary": "ข้อสอบออนไลน์ที่บังคับทำในโหมดเต็มหน้าจอ",
      "status": "ใช้งานจริง",
      "stack": [
        "HTML",
        "JavaScript"
      ],
      "tags": [
        "การสอน",
        "ข้อสอบ",
        "เครือข่าย"
      ],
      "links": [
        {
          "label": "เว็บ",
          "url": "https://ip-calc-test.netlify.app"
        }
      ]
    },
    {
      "id": "netops-lab",
      "type": "project",
      "title": "ระบบเรียน + ส่งใบงาน วิชา 31901-2011 การจัดการระบบเครือข่าย",
      "summary": "นักศึกษาล็อกอินด้วย Google ของวิทยาลัย เรียนและส่งใบงานในที่เดียว",
      "status": "ใช้งานจริง",
      "stack": [
        "TypeScript",
        "Vercel"
      ],
      "tags": [
        "การสอน",
        "เครือข่าย"
      ],
      "links": [
        {
          "label": "เว็บ",
          "url": "https://netops-lab-31901-2011.vercel.app"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/saksit-udtc/netops-lab-31901-2011"
        }
      ],
      "date": "ก.ย. 2569"
    },
    {
      "id": "netsec-lab",
      "type": "project",
      "title": "Network Security Lab (ตรวจงานอัตโนมัติ)",
      "summary": "ชุดปฏิบัติการความปลอดภัยเครือข่ายบน GitHub ส่งงานแล้วตรวจคะแนนอัตโนมัติ",
      "description": "มี lab หลัก, Nmap Lab และ FortiGate Firewall Lab แต่ละชุดมี template ให้นักศึกษาส่งงาน และตรวจด้วย GitHub Actions",
      "status": "ใช้งานจริง",
      "stack": [
        "Python",
        "Scapy",
        "GitHub Actions"
      ],
      "tags": [
        "การสอน",
        "Security",
        "Auto-grade"
      ],
      "links": [
        {
          "label": "network-security-lab",
          "url": "https://github.com/saksit-udtc/network-security-lab"
        },
        {
          "label": "lab-template",
          "url": "https://github.com/saksit-udtc/lab-template"
        },
        {
          "label": "nmap-lab",
          "url": "https://github.com/saksit-udtc/nmap-lab"
        },
        {
          "label": "nmap-lab-template",
          "url": "https://github.com/saksit-udtc/nmap-lab-template"
        },
        {
          "label": "fortigate-template",
          "url": "https://github.com/saksit-udtc/fortigate-firewall-lab-template"
        }
      ],
      "date": "ก.ย. 2569"
    },
    {
      "id": "soc-trainer",
      "type": "project",
      "title": "SOC-TRAINER ศูนย์เฝ้าระวังภัยไซเบอร์",
      "summary": "ใบงานปฏิบัติ 2 ชั่วโมง พร้อมระบบตรวจให้คะแนนสำหรับครู",
      "status": "ใช้งานจริง",
      "stack": [
        "HTML",
        "JavaScript"
      ],
      "tags": [
        "การสอน",
        "Security"
      ],
      "links": [
        {
          "label": "ใบงาน",
          "url": "https://spontaneous-syrniki-508577.netlify.app"
        },
        {
          "label": "ระบบตรวจให้คะแนน",
          "url": "https://bright-maamoul-71d082.netlify.app"
        }
      ]
    },
    {
      "id": "udon-quest",
      "type": "project",
      "title": "Udon Quest",
      "summary": "เกมผจญภัย 5 ด่าน ป่า ทะเลทราย หิมะ ปราสาท ถ้ำ ล้มบอสแล้วเข้าพอร์ทัล",
      "status": "เสร็จแล้ว",
      "stack": [
        "HTML5 Canvas",
        "JavaScript"
      ],
      "tags": [
        "เกม"
      ],
      "links": [
        {
          "label": "เล่น v2",
          "url": "https://udon-quest-v2.netlify.app"
        },
        {
          "label": "v1",
          "url": "https://udon-quest-v1.netlify.app"
        }
      ],
      "featured": true
    },
    {
      "id": "lane-quest",
      "type": "project",
      "title": "Lane Quest: ศึกเครือข่ายพิชิตออร์ค",
      "summary": "เกมการศึกษา ตอบคำถามเครือข่ายคอมพิวเตอร์ให้ถูกเพื่อร่ายสกิลถล่มศัตรู",
      "status": "เสร็จแล้ว",
      "stack": [
        "HTML5",
        "JavaScript"
      ],
      "tags": [
        "เกม",
        "การสอน",
        "เครือข่าย"
      ],
      "links": [
        {
          "label": "เล่น",
          "url": "https://networkgame4.netlify.app"
        },
        {
          "label": "เวอร์ชันก่อน",
          "url": "https://networkgame3.netlify.app"
        }
      ]
    },
    {
      "id": "java-course",
      "type": "project",
      "title": "My Java Course App",
      "summary": "แอปประกอบการสอนภาษา Java",
      "status": "เสร็จแล้ว",
      "stack": [
        "Java"
      ],
      "tags": [
        "การสอน"
      ],
      "links": [
        {
          "label": "GitHub",
          "url": "https://github.com/saksit-udtc/my-java-course-app"
        }
      ],
      "date": "เม.ย. 2569"
    },
    {
      "id": "backend-api-w1",
      "type": "project",
      "title": "Backend API สัปดาห์ที่ 1",
      "summary": "ตัวอย่างโค้ด Backend API สำหรับการสอน",
      "status": "กำลังทำ",
      "stack": [
        "JavaScript"
      ],
      "tags": [
        "การสอน"
      ],
      "links": [
        {
          "label": "GitHub",
          "url": "https://github.com/saksit-udtc/backend-api-w1"
        }
      ],
      "date": "ธ.ค. 2569"
    },
    {
      "id": "course-31901-2002",
      "type": "project",
      "title": "ชุดการสอน 31901-2002 ระบบปฏิบัติการเครื่องแม่ข่าย",
      "summary": "แผนการสอน ใบความรู้ ใบงาน แบบทดสอบ ครบ 15 หน่วย พร้อมงานวิจัย 5 บท",
      "status": "กำลังทำ",
      "stack": [
        "Python",
        "docx"
      ],
      "tags": [
        "การสอน",
        "ปวส.",
        "เอกสาร"
      ],
      "links": []
    },
    {
      "id": "py-web-gui",
      "type": "project",
      "title": "หน้าเว็บ GUI ให้เครื่องมือ Python",
      "summary": "ห่อเครื่องมือ command line ให้เป็นเว็บกดใช้ง่าย และแพ็กเป็นไฟล์ดับเบิลคลิกได้",
      "description": "เช่น MarkItDown web GUI ทำด้วย Streamlit และแพ็กเป็น .exe ด้วย PyInstaller",
      "status": "เสร็จแล้ว",
      "stack": [
        "Python",
        "Streamlit",
        "PyInstaller"
      ],
      "tags": [
        "เครื่องมือ",
        "Desktop"
      ],
      "links": []
    },
    {
      "id": "dept-task-manager",
      "type": "project",
      "title": "Dept Task Manager",
      "summary": "ระบบจัดการงานของแผนก ตั้งแต่วางแผนถึงรายงานผล",
      "status": "พักไว้",
      "stack": [
        "Vercel"
      ],
      "tags": [
        "เว็บแอป"
      ],
      "links": [
        {
          "label": "เว็บ (หยุดชั่วคราว)",
          "url": "https://dept-task-manager-eta.vercel.app"
        }
      ]
    },
    {
      "id": "idea-portfolio",
      "type": "idea",
      "title": "เว็บรวมผลงาน (หน้านี้)",
      "summary": "รวมทุกโปรเจกต์ โค้ด และไอเดียไว้ที่เดียว ค้นหาได้ กรองตามแท็กได้",
      "description": "ต่อยอด: ใส่รูปหน้าจอของแต่ละโปรเจกต์ และ deploy ขึ้นเว็บเพื่อแชร์",
      "status": "กำลังทำ",
      "stack": [
        "HTML",
        "CSS",
        "JavaScript"
      ],
      "tags": [
        "เว็บ"
      ],
      "links": []
    }
  ]
};
