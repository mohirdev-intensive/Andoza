# ModaLink va Andoza loyihasining mavjud holati

2026-12-21. Dasturchi dizaynerlar va biznes egalarini bir joyga yig‘adigan platforma qurmoqchi. Mavjud ilova `projects/modalink/` papkasiga joylandi. Kodda ModaLink nomi, interfeysda Andoza brendi ishlatiladi.

## Kodda mavjud oqimlar

- Dizayner eskiz chizishi, AI variantlarini yaratishi, o‘z ishini so‘rovga biriktirishi va variantni yangi versiya sifatida saqlashi mumkin. Portfolio va katalog sahifalari bor.
- Biznes tashkilot ochishi, brief asosida taklif e’lon qilishi, mos dizaynerlarni ko‘rishi va kelgan javoblarni taqqoslashi mumkin. Dizayner javob beradi, tanlovdan so‘ng chat ochiladi.
- Mehmon, dizayner va biznes uchun bosh sahifalar, hamjamiyat, tanlovlar va yarmarka alohida oqimlar sifatida mavjud.

## Tekshiruv

- `npm run typecheck -- --incremental false` va `npm test` o‘tdi. Vitest 13 faylda 55 testni yakunladi.
- Production build ishga tushdi. Playwright’da eskizdan portfolio nashrigacha, biznes briefidan dizayner javobi va chatgacha, tanlov ovozi va yarmarka bandlovigacha bo‘lgan to‘liq demo o‘tdi.
- Tanlangan 11 ta Playwright testi o‘tdi. Ular orasida Studio’ga kirish, mobil va planshet rejimlari, AI variantni mavjud ishga versiya qilib saqlash va uch rol holati uchun bosh sahifalar bor.
- Brauzer sinovi vaqtinchalik lokal baza va tayyor AI demo natijalaridan foydalandi. Jonli Supabase, Claude va fal.ai integratsiyalari bu sinov doirasida tekshirilmadi.

## Tugallanmagan va ochiq joylar

- Eskiz hisobotida chiziqlar PNG eskizga saqlanishi, qatlamlar orqali tahrirlash hali ulanmagani, mato paneli va Lekalo to‘ldirilmagani ko‘rsatilgan.
- README `modalink-studio-spec.md` fayliga ishora qiladi. Fayl tekshirilgan nusxada topilmadi. README migratsiyalarni `0007` gacha sanaydi, kodda `0008_studio_doc.sql` ham bor. Uning haqiqiy Supabase bazasidagi holati tasdiqlanmagan.
- Keyingi bosqich ustuvorligi [ochiq savollarda](../OPEN_QUESTIONS.md) qayd etildi.
