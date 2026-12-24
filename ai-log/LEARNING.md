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

## 2026-12-25 — Bitta AI xizmatini lokalda sinash

- **Faza / stage:** 4, jonli AI sinovi.
- **Qaror / vaziyat:** Lokal server Gemini’ga ulanadi. Replicate tokeni va Supabase sozlamalari shu jarayon uchun bo‘sh berildi.
- **Nega:** Ilova orqali jonli tarjimani tekshirish mumkin. Rasm yaratish so‘rovi Replicate’ga yetib bormaydi va test profili lokal omborda saqlanadi.
- **Muqobil:** Demo rejimi barcha AI amallari uchun tayyor javob qaytaradi. Replicate’ni kredit yoki budjet tasdiqlangach alohida sinash mumkin.
- **Tekshiruv savoli:** Nega `/api/health` javobidagi `demo:false` ikkala AI provayder ham ishlashini anglatmaydi?
- **Holat:** needs review

## 2026-12-24 — Replicate prediction va billing

- **Faza / stage:** 4, dizaynerning jonli AI sinovi.
- **Qaror / vaziyat:** Bitta rasm uchun Replicate’da bitta prediction yaratiladi. U davom etayotganida ilova o‘sha ID bo‘yicha holatini o‘qiydi.
- **Nega:** Sekin javob kelganida ikkinchi yaratish so‘rovini yuborish yana bitta pullik ishni boshlab yuborishi mumkin.
- **Muqobil:** Provider tayyor bo‘lganda webhook yuborishi mumkin. Synchronous render oqimi uchun mavjud prediction holatini so‘rab turish yetarli.
- **Tekshiruv savoli:** Token muvaffaqiyatli tekshirilgani nega tanlangan modelda bepul render qilishni kafolatlamaydi?
- **Holat:** needs review

## 2026-12-24 — Dizayner renderida ikki AI xizmati

- **Faza / stage:** 4, dizaynerning jonli AI sinovi.
- **Qaror / vaziyat:** Claude tavsifni inglizchaga tarjima qiladi va dizayn tahlilini bajaradi. fal.ai eskizdan tasvir yaratadi. Har bir xizmat uchun serverda alohida kalit kerak.
- **Nega:** Render ketma-ketligi avval matnni tayyorlaydi, keyin eskiz va tayyor promptni rasm modeliga uzatadi.
- **Muqobil:** `DEMO_MODE=true` offline oqimni sinaydi. Jonli model chiqishi va tashqi hisobga ulanishni haqiqiy kalitlar bilan tekshirish kerak.
- **Tekshiruv savoli:** Claude kaliti bo‘lsa-yu fal.ai kaliti bo‘lmasa, tasvirgacha bo‘lgan oqim qayerda to‘xtaydi?
- **Holat:** needs review

## 2026-12-24 — Vercel CLI preview va production

- **Faza / stage:** 4, deploy sinovi.
- **Qaror / vaziyat:** Andoza commitidagi Git kuzatadigan ilova fayllaridan toza nusxa oldim va mavjud Vercel loyihasiga `preview` sifatida yubordim.
- **Nega:** `git archive` lokal `.env` va build fayllarini kiritmaydi, preview esa production domenini o‘zgartirmasdan buildni tekshirishga imkon beradi.
- **Muqobil:** GitHub App orqali avtomatik deploy tashkilot tasdig‘idan keyin ishlatilishi mumkin.
- **Tekshiruv savoli:** Nega Vercel’da build `Ready` bo‘lsa ham, preview health so‘rovi `302` qaytarishi mumkin?
- **Holat:** needs review

## 2026-12-23 — Ichki Git repo va submodule

- **Faza / stage:** 4, Git tuzilmasi.
- **Qaror / vaziyat:** Avval `projects/modalink` o‘z Git tarixi va remote manziliga ega lokal checkout bo‘lgan. Bitta Andoza kloniga ilova kodini qo‘shish uchun keyin fayllar asosiy repoga import qilingan.
- **Nega:** Alohida checkoutni asosiy repo kloni olib kelmaydi. Submodule ishlatilsa, asosiy repo ichki repo commitini ko‘rsatadi va uni alohida yuklab olish mumkin.
- **Muqobil:** Bitta repoda kodni bevosita kuzatish klonlash va deploy manbasini boshqarishni soddalashtiradi.
- **Tekshiruv savoli:** ModaLink’ning yangi commitini push qilgandan keyin Andoza submodule orqali o‘sha commitni ko‘rishi uchun qayerda commit qilish kerak?
- **Holat:** needs review

## 2026-12-23 — Vercel loyihasi va Git manbasi

- **Faza / stage:** 4, Vercel manbasini almashtirish.
- **Qaror / vaziyat:** Vercel loyihasi saqlandi, build papkasi `projects/modalink`ga o‘zgartirildi, GitHub App ruxsati kutilmoqda.
- **Nega:** Repo ulanishi keyingi build manbasini belgilaydi. Git manbasi uzilganda oxirgi production deploy Vercelda `READY` holatida qoldi.
- **Muqobil:** Yangi Vercel loyiha ochilsa, production domeni va deploy sozlamalarini ko‘chirish kerak bo‘ladi.
- **Tekshiruv savoli:** Vercel repoga kirish huquqini qayerdan oladi va `Root Directory` nima uchun kerak?
- **Holat:** needs review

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
