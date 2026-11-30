# Extrain Web — Vercel থেকে Coolify-তে সরানো

**তারিখ:** ১ ডিসেম্বর ২০২৬
**কারণ:** Vercel ফ্রি প্ল্যানের লিমিট শেষ, সাইট ও API দুটোই বন্ধ (402 DEPLOYMENT_DISABLED)।

## কী কী রেডি করা হয়েছে

| অংশ | রেপো | কী বদলেছে | লোকালে টেস্ট |
|---|---|---|---|
| ব্যাকএন্ড (API) | `extrain_web_server` | Vercel ছাড়া অন্য জায়গায় সার্ভার নিজে চালু হয় (আগে production-এ চালুই হতো না); `Dockerfile`; Node 20; extrainweb.com থেকে রিকোয়েস্ট অনুমতি | ✅ production মোডে চালু, ডাটাবেস কানেক্ট, `/api/health` ও `/api/websites` ঠিক |
| ফ্রন্টএন্ড (সাইট) | `extrain_web_client` | `output: "standalone"`; `Dockerfile`; API ঠিকানা `https://api.extrainweb.com/api` | ✅ হোম, ব্লগ, confirm-order, ঢাকা পেজ, sitemap, ছবি — সব 200 |

## ধাপ ১ — ব্যাকএন্ড (আগে এটা)

Coolify → **+ New Resource** → **Public/Private Repository** → `sakkib443/extrain_web_server`, branch `main`

- **Build Pack:** Dockerfile
- **Port:** `5000`
- **Domain:** `https://api.extrainweb.com`
- **Environment Variables** (মান আপনার লোকাল `extrain_web_server/.env` থেকে কপি করুন):

```
NODE_ENV=production
PORT=5000
DATABASE_URL=...
JWT_ACCESS_SECRET=...
JWT_REFRESH_SECRET=...
BCRYPT_SALT_ROUNDS=...
FRONTEND_URL=https://www.extrainweb.com
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
EMAIL_HOST=...
EMAIL_PORT=...
EMAIL_USER=...
EMAIL_PASS=...
EMAIL_FROM=...
```

- **Deploy** চাপুন। চেক: `https://api.extrainweb.com/api/health` → `"API is healthy"`
- MongoDB Atlas ব্যবহার করলে: Atlas → Network Access-এ সার্ভারের IP যোগ করুন (না থাকলে "Database connection failed" আসবে)।

## ধাপ ২ — ফ্রন্টএন্ড

Coolify → **+ New Resource** → `sakkib443/extrain_web_client`, branch `main`

- **Build Pack:** Dockerfile
- **Port:** `3000`
- **Domains:** `https://www.extrainweb.com,https://extrainweb.com`
  (extrainweb.com → www রিডাইরেক্ট চালু রাখুন — Coolify-তে "Redirect to www")
- **Build Variables** (Build time-এ টিক দিন):

```
NEXT_PUBLIC_API_URL=https://api.extrainweb.com/api
NEXT_PUBLIC_BASE_URL=https://www.extrainweb.com
```

- **Deploy** চাপুন।

## ধাপ ৩ — ডোমেইনের DNS (যেখানে extrainweb.com কেনা)

পুরনো Vercel রেকর্ড মুছে নতুন সার্ভারের IP দিন:

| Type | Name | Value |
|---|---|---|
| A | `@` | নতুন সার্ভারের IP |
| A | `www` | নতুন সার্ভারের IP |
| A | `api` | নতুন সার্ভারের IP |

DNS বদলানোর ৫ মিনিট–কয়েক ঘণ্টার মধ্যে সাইট চালু হবে, Coolify নিজে SSL (https) বানিয়ে নেবে।

## ধাপ ৪ — শেষে চেক

- `https://www.extrainweb.com` খোলে
- `/website` পেজে ৩৩টা সাইট আসে (API ঠিক আছে)
- লগইন ও ড্যাশবোর্ড কাজ করে
- `/confirm-order` থেকে একটা টেস্ট অর্ডার যায়
- Google Search Console → URL Inspection → হোমপেজ "Request indexing"

## খেয়াল রাখুন

- GitHub-এ push করলে Coolify-তে auto deploy চালু করতে চাইলে Coolify → Webhooks / GitHub App সেট করুন।
- Vercel-এর প্রজেক্ট দুটো পরে মুছে দিতে পারেন (DNS সরানোর পর), যাতে দুই জায়গায় না চলে।
- `public/googlec50ea6eecd8be066.html` ফাইল কখনো মুছবেন না (Search Console ভেরিফিকেশন)।
