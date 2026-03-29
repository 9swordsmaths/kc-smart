# KC SMART - หน้าเมนูโรงเรียน

หน้าเมนูหลักสำหรับโรงเรียนสะเดา "ขรรค์ชัยกัมพลานนท์อนุสรณ์"

## วิธี Deploy บน Vercel

### วิธีที่ 1: ผ่าน GitHub (แนะนำ)

1. **สร้าง GitHub repository** แล้วอัปโหลดโปรเจคนี้ขึ้นไป
   ```bash
   git init
   git add .
   git commit -m "Initial KC SMART menu"
   git remote add origin https://github.com/YOUR_USERNAME/kc-smart.git
   git push -u origin main
   ```

2. **ไปที่ [vercel.com](https://vercel.com)** → Sign in ด้วย GitHub

3. **คลิก "Add New Project"** → เลือก repository `kc-smart`

4. **คลิก Deploy** — Vercel จะ detect Next.js อัตโนมัติ ✅

5. ได้ URL เช่น `https://kc-smart.vercel.app`

---

### วิธีที่ 2: ผ่าน Vercel CLI

```bash
npm install -g vercel
cd kc-smart
vercel
```

---

## การแก้ไขลิงก์เมนู

แก้ไขไฟล์ `app/page.js` ในส่วน `menuItems` เปลี่ยน `href: '#'` เป็น URL จริง เช่น:

```js
{
  label: 'ตารางเรียน',
  href: 'https://your-url.sadaokc.com',
  ...
}
```

## การเพิ่มเมนูใหม่

เพิ่ม object ใน array `menuItems` ใน `app/page.js`:

```js
{
  id: 25,
  label: 'ชื่อเมนู',
  gradFrom: '#สีเริ่ม',
  gradTo: '#สีสิ้นสุด',
  emoji: '🎯',
  href: 'https://...',
}
```

## Tech Stack
- **Next.js 14** (App Router)
- **CSS Modules** (ไม่ต้องลง dependency เพิ่ม)
- **Google Fonts** (Kanit + Sarabun)
