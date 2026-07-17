# Banana Buddy Pro — Landing Page

Landing Page แบบ responsive สำหรับ Banana Buddy Pro สร้างด้วย Next.js และพร้อมนำขึ้น Vercel

## จุดเด่นของหน้าเว็บ

- อิง Master Palette และ Visual Identity จาก Brand Bible v2.0
- ใช้ฟอนต์ Kanit แบบรวมไฟล์ไว้ในโปรเจกต์ ไม่ต้องโหลดจาก Google Fonts ขณะเปิดเว็บ
- โครงสร้างหน้าเดียว: Hero, เนื้อหาหลัก 3 หมวด และ CTA
- รองรับเดสก์ท็อป แท็บเล็ต และมือถือ
- มี SEO metadata, Open Graph image, favicon และ semantic HTML
- ไม่พึ่งฐานข้อมูล ฟอร์ม หรือบริการภายนอก จึง deploy ได้ทันที
- รองรับ `prefers-reduced-motion` และมี accessible labels สำหรับลิงก์หลัก

## โครงสร้างสำคัญ

```text
banana-buddy-pro-landing/
├── app/
│   ├── globals.css       # สี เลย์เอาต์ responsive และ animation
│   ├── layout.tsx        # SEO metadata และโครง HTML
│   └── page.tsx          # เนื้อหา Landing Page
├── public/
│   ├── banana-buddy-pro.webp
│   └── favicon.png
├── next.config.ts
├── package.json
└── tsconfig.json
```

## เปิดดูในเครื่อง

ต้องมี Node.js 22 ขึ้นไป จากนั้นเปิด Terminal ในโฟลเดอร์นี้แล้วรัน:

```bash
npm install
npm run dev
```

เปิด `http://localhost:3000`

ตรวจ production build ด้วย:

```bash
npm run build
```

## นำขึ้น Vercel — วิธีแนะนำ

1. สร้าง repository ใหม่ใน GitHub แล้วอัปโหลดไฟล์ทั้งหมดในโฟลเดอร์นี้ขึ้นไป
2. เข้า Vercel Dashboard แล้วกด **Add New → Project**
3. เลือก **Import** repository ที่เพิ่งสร้าง
4. ตรวจว่า Framework Preset เป็น **Next.js** และ Root Directory เป็น `./`
5. ไม่ต้องเพิ่ม Environment Variables สำหรับเวอร์ชันนี้
6. กด **Deploy** เมื่อเสร็จ Vercel จะให้ URL สำหรับเปิดเว็บทันที

เมื่อเชื่อม Git repository แล้ว การ push ครั้งถัดไปจะสร้าง deployment ใหม่ให้อัตโนมัติ

## ต่อโดเมนจาก Z.com

1. เปิดโปรเจกต์ใน Vercel แล้วไปที่ **Settings → Domains**
2. ใส่โดเมนหลักของคุณ เช่น `example.com` และเพิ่ม `www.example.com` ด้วย
3. Vercel จะแสดงค่า DNS ที่เจาะจงสำหรับโปรเจกต์ ให้คัดลอกค่านั้น
4. เปิดหน้า DNS Management ของ Z.com แล้วเพิ่ม/แก้ record ตามที่ Vercel แสดง
   - Apex domain เช่น `example.com` ใช้ A record
   - Subdomain เช่น `www.example.com` ใช้ CNAME record
5. กลับไป Vercel แล้วรอจนสถานะโดเมนขึ้น **Valid Configuration**
6. ตั้งโดเมนที่ต้องการเป็น Primary และให้ Vercel redirect อีกโดเมนเข้าหาโดเมนหลัก

อย่าใช้ค่า DNS จากตัวอย่างทั่วไป ให้ยึดค่าที่ Vercel แสดงในหน้า Domains ของโปรเจกต์ เพราะ CNAME อาจเป็นค่าเฉพาะโปรเจกต์

เอกสารทางการ: [Deploying to Vercel](https://vercel.com/docs/deployments) และ [Adding a custom domain](https://vercel.com/docs/domains/working-with-domains/add-a-domain)

## จุดที่ควรแก้ก่อนเปิดตัวจริง

หน้าเว็บพร้อม deploy แล้ว แต่ CTA ตอนนี้ใช้ลิงก์ภายในหน้าเพราะยังไม่มี URL เพจ Facebook หรือช่องทางหลักในข้อมูลแบรนด์ เมื่อมี URL จริง ให้แก้ค่า `href` ของปุ่มหลักใน `app/page.tsx` ให้ชี้ไปช่องทางนั้น

ข้อความ สี และภาพมาสคอตทั้งหมดแก้ได้จาก `app/page.tsx`, `app/globals.css` และไฟล์ใน `public/`
