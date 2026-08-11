# آسان‌خرید (Asan Kharid)

سایت + پنل مدیریت فروشگاه‌ها با Next.js و Supabase.

## راه‌اندازی محلی

1. `npm install`
2. `npm run dev`
3. باز کردن http://localhost:3000

## دیپلوی روی Netlify

1. پروژه را به GitHub پوش کن
2. در Netlify از GitHub import کن
3. Environment Variables را تنظیم کن:
   - NEXT_PUBLIC_SUPABASE_URL
   - NEXT_PUBLIC_SUPABASE_ANON_KEY
4. Build command: `npm run build`
5. Publish directory: `.next` (یا از Netlify Next.js plugin استفاده کن)

## پنل ادمین

آدرس: /admin

فعلاً بدون لاگین است (فقط خودت استفاده کن). بعداً می‌توانیم لاگین اضافه کنیم.
