# Registration and Certificate Management System
### ระบบลงทะเบียน ออกเกียรติบัตร และประเมินความพึงพอใจ (Standalone System)

ระบบบริหารจัดการกิจกรรม, การลงทะเบียนผู้เข้าร่วม, การเช็คชื่อหน้างานด้วย QR Code, การทำแบบประเมินความพึงพอใจตามเกณฑ์มาตรฐาน Likert Scale ($\bar{X}$, S.D.), และการออกแบบ/ออกเกียรติบัตรออนไลน์ (พร้อมระบบตรวจสอบความถูกต้องด้วย QR Code)

---

## ฟังก์ชันหลัก (Key Features)

1. **การจัดการกิจกรรมและระบบประชาสัมพันธ์ (Event Management)**:
   - สร้าง แก้ไข และเปิด/ปิดระบบย่อยแยกอิสระ (ระบบลงทะเบียน, ระบบแบบประเมิน/แบบสำรวจ, และระบบออกเกียรติบัตร)
   - อัปโหลดภาพแบนเนอร์กิจกรรม (แสดงผลเต็มสัดส่วนจริงทั้งในการ์ดหน้าแรกและหน้าลงทะเบียน)
   - รองรับการระบุรหัสโครงการอ้างอิง (Project Ref Code)
   - ลิงก์และ QR Code ประชาสัมพันธ์ พร้อมดาวน์โหลดไฟล์ PNG ความละเอียดสูง
2. **ระบบลงทะเบียน ปรับแต่งฟอร์ม และเช็คชื่อ (Registration, Form Builder & Check-in)**:
   - ตัวแก้ไขฟอร์มลงทะเบียน (Registration Form Editor) พร้อม Live Preview: เปิด/ปิดฟิลด์มาตรฐาน, เพิ่มคำถามเพิ่มเติม (Text, Textarea, Radio, Dropdown, Checkbox), เลือกธีมสี และปรับแต่งข้อความแนะนำ
   - ผู้เข้าร่วมลงทะเบียนผ่านหน้าเว็บสาธารณะพร้อมบัตรลงทะเบียน QR Code ประจำตัว
   - ระบบเช็คชื่อหน้างานด่วน (Quick Check-in) ด้วยเบอร์โทร, เลขบัตร 13 หลัก หรือ ID
   - นำเข้ารายชื่อผู้ลงทะเบียนจาก CSV และส่งออกรายชื่อเป็นไฟล์ CSV (UTF-8 BOM) พร้อมคอลัมน์คำตอบเพิ่มเติมอัตโนมัติ
   - ซ่อนแถบขั้นตอนและค้นหาเกียรติบัตรด้านขวาอัตโนมัติเมื่อกิจกรรมไม่ได้เปิดใช้งานระบบออกเกียรติบัตร
3. **ระบบแบบประเมินความพึงพอใจและแบบสำรวจ (Evaluation & Survey System)**:
   - รองรับทั้ง **แบบประเมินความพึงพอใจ** ($\bar{X}$, S.D., Likert Scale 5 ระดับ) และ **แบบสำรวจข้อมูล (Survey)**
   - รองรับประเภทคำถามครบถ้วน: คะแนน 5 ระดับ, ตัวเลือกเดียว (Radio), หลายตัวเลือก (Checkbox), ข้อความปลายเปิด และ **ข้อใหญ่มีข้อย่อย (Sub-items)** พร้อมปุ่มลัด `ไม่มี (-)`
   - ปรับแต่งธีมสี, สไตล์การให้คะแนน, นำเข้าแม่แบบมาตรฐาน, ส่งออกผลลัพธ์เป็น CSV และพิมพ์รายงานสรุปผล PDF
   - เชื่อมโยงสิทธิ์การรับเกียรติบัตรอัตโนมัติทันทีหลังตอบแบบประเมิน
4. **ระบบออกแบบและออกเกียรติบัตร (Certificate Studio)**:
   - Interactive Visual Designer: จัดวางบล็อกชื่อ, กิจกรรม, เลขที่เกียรติบัตร และ QR Code แบบ Drag & Drop
   - เลือกฟอนต์ไทยสวยงามมาตรฐาน (สารบรรณ, ชาร์ม, ศรีศักดิ์, พร้อมท์, คณิต ฯลฯ)
   - อัปโหลดภาพพื้นหลังเกียรติบัตรขนาด A4 แนวนอน
   - ระบบสร้างเลขที่เกียรติบัตรอัตโนมัติ (Running Number) และส่งออกเกียรติบัตรทั้งหมดเป็นไฟล์ ZIP (Batch Export)
   - ดาวน์โหลดเอกสาร PDF (A4 แนวนอน Full-bleed) และภาพ PNG คมชัดสูง
5. **ระบบตรวจสอบและค้นหาเกียรติบัตรสาธารณะ (Public Search & Verification)**:
   - **หน้าค้นหาเกียรติบัตร**: ค้นหาย้อนหลังด้วยเบอร์โทร, เลขบัตร หรือชื่อ
   - **หน้าตรวจสอบความถูกต้อง (Verification Portal)**: สแกน QR Code บนเกียรติบัตรเพื่อยืนยันเอกสารจริง
6. **การยืนยันตัวตนและตั้งค่าระบบ (Authentication & Administration)**:
   - หน้า Login แบบ Standalone รองรับการเข้าสู่ระบบด้วยบัญชีภายในและ SSO
   - หน้าตั้งค่าระบบส่วนกลางสำหรับผู้ดูแลระบบ (ธีมระบบ, ข้อมูลองค์กร) และหน้าติดตั้งระบบ (`/install`)

---

## 🏗 โครงสร้างโปรเจกต์ (Monorepo)

```
Registration and Certificate Management System/
├── apps/
│   ├── api/             # Backend: Node.js Express, TypeScript, Prisma ORM
│   └── web/             # Frontend: Next.js 16 (App Router), Tailwind CSS, SweetAlert2
├── storage/             # จัดเก็บภาพแบนเนอร์ พื้นหลังเกียรติบัตร และลายเซ็น
├── package.json         # Root package script
└── pnpm-workspace.yaml  # pnpm workspace config
```

---

## 🚀 การติดตั้งและเริ่มใช้งาน (Getting Started)

### 1. ติดตั้ง Dependencies
```bash
pnpm install
```

### 2. ซิงค์ฐานข้อมูลและ Seed ข้อมูลเริ่มต้น
```bash
pnpm db:generate
pnpm --filter api exec prisma db push
pnpm db:seed
```

### 3. รันเซิร์ฟเวอร์ในโหมด Development
```bash
pnpm dev
```
- **Frontend Web**: [http://localhost:3006](http://localhost:3006)
- **Backend API**: [http://localhost:5060](http://localhost:5060)

---

## 🐳 การใช้งานด้วย Docker & Docker Compose

ระบบรองรับการรันแบบ Containerization ด้วย Docker Compose เต็มรูปแบบ พร้อม MySQL, Express Backend API, และ Next.js Frontend โดยมีการ Migrate และ Seed ข้อมูลให้อัตโนมัติ

### 1. คัดลอกไฟล์ Environment
```bash
cp .env.example .env
```

### 2. สั่งเริ่มระบบด้วย Docker Compose
```bash
docker compose up -d --build
```

### 3. ตรวจสอบสถานะการทำงานของ Containers
```bash
docker compose ps
```

- **Frontend (Web App)**: [http://localhost:3006](http://localhost:3006)
- **Backend (API)**: [http://localhost:5060](http://localhost:5060)
- **Database (MySQL 8.0)**: `localhost:3308` (User: `plan_user`, Password: `plan_password`, Database: `registration_certificate_db`)

### 4. การหยุดการทำงาน
```bash
docker compose down
```

---

## 🔑 บัญชีผู้ใช้เริ่มต้น (Default Seed Accounts)

| บัญชี | Username | Password | บทบาท (Role) |
|---|---|---|---|
| **ผู้ดูแลระบบ (Admin)** | `admin` | `admin1234` | ดูแลระบบทั้งหมด |
| **ผู้จัดกิจกรรม (Organizer)** | `organizer` | `password1234` | สร้างและจัดการกิจกรรม |

