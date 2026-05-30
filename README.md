# 💍 Walimatul Ursy — Irfan & Syarifah Intan

## 🚀 Deploy ke Vercel (Langkah Mudah)

### 1. Upload ke GitHub
```bash
cd wedding-invitation

git init
git add .
git commit -m "first commit"

# Buat repo baru di github.com lalu:
git remote add origin https://github.com/USERNAME/REPO-NAME.git
git branch -M main
git push -u origin main
```

### 2. Deploy ke Vercel
1. Buka **https://vercel.com** → Login dengan GitHub
2. Klik **"Add New Project"**
3. Import repo `wedding-invitation`
4. Vercel otomatis detect Next.js → klik **Deploy**
5. Selesai! Dapat link seperti: `https://wedding-invitation-xxx.vercel.app`

---

## 💻 Jalankan Lokal
```bash
npm install
npm run dev
# Buka http://localhost:3000
```

## 📁 Struktur
```
wedding-invitation/
├── app/           → layout.tsx, page.tsx, globals.css
├── components/    → semua komponen
├── public/
│   ├── hero.jpg   ← foto pengantin
│   └── audio/
│       └── gamelan.mp3
└── ...config files
```

## ✨ Fitur
- Cinematic opening gate + foto latar
- Hero photo edge-blending (dissolve ke background)
- Mouse parallax 3D + scroll parallax
- Countdown flip 3D real-time (13 Juni 2026)
- Audio gamelan fade-in otomatis
- Google Maps terintegrasi
- RSVP → WhatsApp
- Copy rekening BCA satu ketuk
- Mobile-first, siap Vercel
