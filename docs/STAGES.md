# Andoza birinchi reliz ishlari

## Stage 1 — Katalogdan yozishmagacha · 0.1.0

- [x] Mahalliy moda so‘rovlarida tutuq belgisi va dizayner filtrlaridagi kamchiliklarni aniqlash.
- [x] Matnli katalogda mos dizaynerlar va ularni tasdiqlovchi portfolio ishlarini topishdagi kamchiliklarni tuzatish.
- [x] Biznes profili bilan katalog → portfolio → shaxsiy chat → dizayner javobini bitta brauzer ssenariysida tekshirish.

Qabul mezoni — «milliy uslub» natijasida tegishli ish chiqadi, tanlangan filtrlar natijaga ta’sir qiladi va izohli natijadan portfolio hamda xabargacha borish mumkin.

Natija — TypeScript, 60 ta Vitest va `e2e/platform.spec.ts`dagi reliz ssenariysi demo production buildda o‘tdi. Staging’da jonli qidiruv va chat umumiy reliz tekshiruvida qayta ko‘riladi.

## Stage 2 — Eskizdan statik rendergacha · 0.2.0

- [x] Mavjud chizma panelida yaratilgan eskiz render uchun saqlanishi va qayta ochilishini tekshirish.
- [x] Chizilgan eskizdan statik natija olishni brauzerda tekshirish va topilgan to‘siqlarni tuzatish.

Qabul mezoni — dizayner eskiz chizib, statik tasvir oladi. Sahifani qayta ochganda ish va render versiyasi mavjud. Jonli AI bahosi demo testidan alohida yoziladi.

Natija — kechiktirilgan autosave bilan ishlaydigan Playwright ssenariysi avval uchta eskiz so‘rovini qayd etdi. Tuzatishdan keyin bitta eskiz saqlandi, render aynan shu versiyaga bog‘landi va sahifa qayta yuklanganda AI ko‘rinishida tasvir ko‘rindi.

## Ommaviy relizdan oldingi tekshiruv

- [x] Gemini orqali sintetik matn tarjimasi va eskiz tahlilini jonli API’da tekshirish.
- [ ] Replicate’da `google/nano-banana-2` modeli uchun bepul API sinovi mavjudligini tekshirish. Imkon bo‘lsa, test akkaunti va sintetik eskiz bilan eskiz → jonli render → sahifani qayta ochganda saqlangan natijani tekshirish.
- [ ] Dizayner oqimi qabul qilingach, biznes oqimiga o‘tish. Staging’da test akkauntlari bilan jonli katalog va chatni tekshirish.
