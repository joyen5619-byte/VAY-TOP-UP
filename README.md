# 💎 Game Top-up Store (ដូច Dalin Store)

Website បញ្ចូលពេជ្រ Free Fire, Mobile Legends, PUBG, Honor of Kings  
**Code ពេញលេញ** – Frontend + Backend + Admin Panel

---

## 🚀 របៀបដំណើរការ

### 1. តម្រូវការ
- Node.js 18+ (ណែនាំ 20+)

### 2. ដំឡើង
```bash
cd game-topup-store
npm install
npm start
```

បើក browser៖ **http://localhost:3000**

### 3. Admin
- URL: http://localhost:3000/admin/login
- Username: `admin`
- Password: `admin123`

---

## 📁 រចនាសម្ព័ន្ធឯកសារ

```
game-topup-store/
├── server.js              # Backend ចម្បង
├── package.json
├── database/              # JSON Database (auto create)
│   ├── games.json
│   ├── packages.json
│   ├── orders.json
│   ├── settings.json
│   └── admin.json
├── views/                 # EJS Templates
│   ├── index.ejs
│   ├── game.ejs
│   ├── order.ejs
│   ├── check.ejs
│   ├── 404.ejs
│   ├── partials/
│   └── admin/
├── public/
│   └── js/app.js
└── README.md
```

---

## ✨ មុខងារ

### អតិថិជន
- ជ្រើសហ្គេម (FF, MLBB, PUBG, HOK)
- ជ្រើសកញ្ចប់ពេជ្រ
- បញ្ចូល Player ID
- បង្កើត Order
- ពិនិត្យស្ថានភាព Order
- បង្ហាញគណនីបង់ប្រាក់ (ABA, Wing...)

### Admin
- Dashboard មើល Order ទាំងអស់
- ប្តូរស្ថានភាព Order (pending → paid → completed)
- មើល Packages
- កែ Settings (ឈ្មោះហាង, លេខគណនី...)

---

## ⚠️ សំខាន់ – សម្រាប់ប្រើពិត

នេះជា **Demo / Template**។ ដើម្បីប្រើពាណិជ្ជកម្មត្រូវធ្វើ៖

1. **ភ្ជាប់ Payment Gateway**
   - ABA PayWay API
   - Wing Money API
   - TrueMoney
   - KHQR

2. **ភ្ជាប់ Top-up API**
   - ទិញ API ពី Supplier (ដូច Dalin Store មាន partner API)
   - ឬប្រើ Manual (Admin ដាក់ដោយដៃ)

3. **សុវត្ថិភាព**
   - ប្តូរ `secret` ក្នុង session
   - ប្តូរ password Admin
   - ប្រើ HTTPS
   - បន្ថែម Rate limit, Captcha

4. **Hosting**
   - VPS (DigitalOcean, Contabo, AWS...)
   - ឬ Railway / Render / Vercel (សម្រាប់ Node)

---

## 🔧 កែ Packages / Games

កែឯកសារ `database/packages.json` និង `database/games.json`  
រួច Restart server (`npm start`)

---

## 📞 ការប្រើប្រាស់

បន្ទាប់ពី `npm start`៖
1. ចូលទំព័រដើម → ជ្រើសហ្គេម
2. ជ្រើសកញ្ចប់ → បញ្ចូល ID → បញ្ជាទិញ
3. ចូល Admin → ប្តូរស្ថានភាព Order ទៅ `completed`

---

**សូមជោគជ័យបង!**  
ប្រសិនបើត្រូវការជួយភ្ជាប់ Payment ឬ Auto Top-up API ប្រាប់មកបាន។
