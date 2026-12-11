// تنظیمات یک‌جای حساب گیت‌هاب
//
// با تغییر GH_USER همه‌ی لینک‌های گیت‌هاب و گیت‌هاب‌پیجز سایت (پروژه‌ها + پروفایل)
// یک‌جا عوض می‌شوند؛ لازم نیست دنبال آدرس‌ها در data.js بگردید.
//
// راه ۱: همین مقدار زیر را عوض کنید.
// راه ۲: در فایل .env بنویسید:  VITE_GH_USER=username
//        (یا در GitHub: Settings → Secrets and variables → Actions → Variables
//         یک متغیر به نام VITE_GH_USER بسازید)
//
// import.meta.env در Node (اسکریپت اسکرین‌شات) وجود ندارد، برای همین با ?. خوانده می‌شود.

export const GH_USER = import.meta.env?.VITE_GH_USER || 'arabasal606-pixel'

// مخزن این پورتفولیو روی حساب جدید
export const GH_REPO = 'asal-portfolio'

// آدرس صفحه‌ی زنده‌ی یک مخزن روی GitHub Pages
export const ghPages = (repo, file = '') =>
  `https://${GH_USER}.github.io/${repo}/${file}`

// آدرس مخزن روی گیت‌هاب
export const ghRepo = (repo) => `https://github.com/${GH_USER}/${repo}`

// آدرس پروفایل گیت‌هاب
export const ghProfile = () => `https://github.com/${GH_USER}`
