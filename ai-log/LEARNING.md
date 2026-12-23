# Bilim bo'shliqlari jurnali (Learning log)

> AI siz so'ramagan texnik qaror qilganda yoki siz bilmagan narsa chiqqanda shu yerga yozadi.
> Bu fayl portfoliongizning eng qimmatli qismi: u nimani **o'rganganingizni** ko'rsatadi.
> `savol` buyrug'i bilan `needs review` mavzulari bo'yicha o'zingizni tekshiring.

<!-- Format:
## YYYY-MM-DD — <Mavzu> (masalan: SQLite va PostgreSQL)
- **Faza / stage:**
- **Qaror / vaziyat:** nima bo'ldi
- **Nega:** oddiy tilda tushuntirish
- **Muqobil:** nima tanlanmadi va qachon u yaxshiroq bo'lardi
- **Tekshiruv savoli:** ...
- **Holat:** needs review | understood
-->

## 2026-12-21 — Brauzer sinovini alohida demo nusxada bajarish

- **Faza / stage:** 1, mavjud ModaLink kodini tekshirish.
- **Qaror / vaziyat:** Playwright uchun Git’da kuzatiladigan fayllardan vaqtinchalik nusxa olindi.
- **Nega:** Playwright sinov boshida demo bazasini qayta yaratadi. Alohida nusxa yangi seed yozish imkonini beradi va asosiy papkadagi konfiguratsiya hamda ma’lumotlarga tegmaydi.
- **Muqobil:** Asosiy papkada ishlatish mumkin, agar sinov yozadigan papkaning vaqtinchalik ekani avval tekshirilsa.
- **Tekshiruv savoli:** Nega `DEMO_MODE=true` bilan birga test uchun alohida ma’lumot papkasi kerak?
- **Holat:** needs review

## 2026-12-21 — Matnli qidiruv natijasini tekshirish

- **Faza / stage:** 2–4, katalogdan chatgacha.
- **Qaror / vaziyat:** Mavjud qidiruvni o‘zbekcha yozuv va portfolio filtrlari bilan tekshirdim. Behance qidiruv oqimi, Supabase qidiruv yondashuvi va Elastic’ning natijalarni baholash hujjatlarini ishlatdim.
- **Nega:** «Natija bor» degan tekshiruv tasodifiy natijani ham o‘tkazadi. Mos dizaynerning yuqorida chiqishi va uni tasdiqlovchi portfolio ishi aniqroq dalil beradi.
- **Muqobil:** Yangi qidiruv servisi yoki indeksdan boshlash. Buning foydasi bir xil, oldindan baholangan so‘rovlar bilan o‘lchanadi.
- **Tekshiruv savoli:** «Milliy uslubda adras ko‘ylak» so‘roviga uchta natija chiqsa, qidiruv haqiqatan yaxshi ishlaganini qanday baholaysiz?
- **Holat:** needs review

## 2026-12-21 — Studio avtomatik saqlashi va render so‘rovi

- **Faza / stage:** 4, eskizdan statik tasvirgacha.
- **Qaror / vaziyat:** Rejim almashishi va render bosilishi davom etayotgan eskiz saqlashini kutadi.
- **Nega:** Bir chizma parallel saqlansa, ortiqcha versiyalar chiqadi va render noto‘g‘ri versiyaga bog‘lanishi mumkin. Saqlash paytida qo‘shilgan chiziqlar hali saqlanishi kerak deb belgilangan holda qoladi.
- **Muqobil:** Saqlash tugaguncha butun muharrirni bloklash. Bu chizishda ortiqcha kutish yaratadi.
- **Tekshiruv savoli:** Nega render animatsiyasini boshlashdan oldin server qaytargan eskiz versiyasini kutishimiz kerak?
- **Holat:** needs review

## 2026-12-22 — Bitta klon va ichki Git repo

- **Faza / stage:** 4, repozitoriy tuzilishi.
- **Qaror / vaziyat:** ModaLink’ning amaldagi fayllari Andoza Git’iga to‘g‘ridan-to‘g‘ri kiritildi. Oldingi commitlar lokal zaxiraga ko‘chirildi.
- **Nega:** Bitta oddiy klonda kod, hujjat va testlar birga keladi. `.gitignore` lokal sozlamalar, demo ma’lumotlar va build fayllarini klondan tashqarida saqlaydi.
- **Muqobil:** Submodule alohida ModaLink reposiga havola saqlaydi va klondan keyin uni alohida yuklashni talab qiladi.
- **Tekshiruv savoli:** Andoza’ning yangi klonida nega `.env.example` bor, `.env.local` esa yo‘q?
- **Holat:** needs review

## 2026-12-23 — Lokal demo serverini fonda yuritish

- **Faza / stage:** 4, lokal demo.
- **Qaror / vaziyat:** Mavjud `.data-v2` demo bazasi bilan Next.js serveri `127.0.0.1:3000`da foydalanuvchining systemd xizmati sifatida ishga tushirildi.
- **Nega:** `127.0.0.1` manzili serverni shu kompyuterdan ochish imkonini beradi. Systemd xizmatni terminal yopilgandan keyin ham yuritadi.
- **Muqobil:** `npm run dev`ni terminalda ishlatib, server chiqishini shu oynadan kuzatish mumkin.
- **Tekshiruv savoli:** Lokal server `127.0.0.1` manziliga bog‘langanda unga qayerdan kirish mumkin?
- **Holat:** needs review
