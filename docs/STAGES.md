# Andoza ish bosqichlari

Stage 1–2 avval qabul qilingan lokal natijalar. Stage 3 dan boshlab asosiy oqimlar AI kalitlarisiz ishlashi birinchi o‘rinda. Quyidagi versiyalar ish rejasidagi mo‘ljallar. Har bir amaliy bosqich 1–3 ish kuniga sig‘adigan hajmda olinadi, kattaroq ishlar kichik bosqichlarga bo‘linadi.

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

## Stage 3 — Tayyor ishlarni portfoliosiga yuklash · 0.3.0

Maqsad — dizayner o‘z faylidan ommaviy portfolio ishini yarata oladi.

- [x] Dizayner Bosh sahifasidan AI’siz rasm yuklash va nashr qilish yo‘lini ulash. Profil tugagach odatiy yo‘nalish Bosh sahifa.
- [ ] Qo‘lda to‘ldiriladigan minimal maydonlar va nashr oqimini kelishish. Mavjud loyiha sahifalarida yuklash, tahrirlash, muqova va nashrni ulash.
- [x] Lokal testda ish egasining nashr va tahririni, boshqa foydalanuvchining tahriri rad etilishini, ommaviy portfolio va katalog ko‘rinishini tekshirish.
- [ ] Staging’da upload, tahrir, nashr va eski portfolio ishlarini qayta tekshirish.

Qabul mezoni — AI kalitlari berilmagan va `DEMO_MODE=false` bo‘lgan test muhitida dizayner o‘z rasmini yuklaydi, nom va tavsifini tahrirlaydi, nashr qiladi. Boshqa test akkaunti natijani portfolio va katalogdan ochadi.

Lokal natija — AI kalitlari bo‘sh va `DEMO_MODE=false` bo‘lgan muhitda nashr, tahrir, ommaviy ish va katalog tekshirildi. Bir xil yuklash IDsi bilan takroriy so‘rov o‘sha ishni qaytardi. Ishga bir nechta rasm qo‘shish va alohida muqova tanlash [ochiq](OPEN_QUESTIONS.md).

## Stage 4 — Katalog va shaxsiy xabar · 0.4.0

Maqsad — ikkala rol odatiy navigatsiyadan ish yoki dizayner topib, yozishma boshlaydi.

- [ ] Katalog lentasi, kalit so‘z, filtr va bo‘sh natijani AI kalitlarisiz tekshirish.
- [ ] Ishdan muallif profiliga, undan shaxsiy chatga o‘tish va javob qaytishini tekshirish.

Qabul mezoni — ikki test akkaunti bilan katalog → portfolio → ikki tomonlama chat oqimi o‘tadi. Faqat kelishilgan xabar turlari ushbu bosqichga kiradi.

## Stage 5 — Profil, tashkilot va taklif · 0.5.0

Maqsad — profil va tashkilotni yuritish hamda taklifni qo‘lda to‘ldirish.

- [ ] Profil va tashkilot sahifalarining asosiy formalarini tekshirish.
- [ ] Biznes egasining shaxsiy kabineti tarkibini aniqlash.
- [ ] Biznes akkauntida taklifni AI brifisiz yozish, saqlash va e’lon qilish yo‘lini tekshirish.

Qabul mezoni — foydalanuvchi o‘z profilini tahrirlaydi. Biznes egasi tashkilot profilini boshqaradi va qo‘lda yozilgan taklifni kabinetidan topadi.

## Stage 6 — Hamjamiyat va yarmarka · 0.6.0

Maqsad — kelishilgan hamjamiyat va yarmarka oqimlarini oddiy navigatsiya orqali yakunlash.

- [ ] Canvas’dagi Lenta, G‘oya xonalari, Tanlovlar va Yangiliklarni lokal ilovada qabul qilish.
- [ ] Profildan post joylash, xona yaratish va sozlash, tanlov qoralamasi va e’lonini tekshirish. Administrator orqali yangilik nashri alohida keyingi bosqich.
- [ ] Yarmarkadagi amaldagi yo‘llarni tekshirish va qabul ssenariylarini belgilash.
- [ ] Tanlangan ssenariylarda ko‘rinadigan ruxsat va holat xabarlarini tekshirish. Ish hajmi kattalashsa, qo‘shimcha oqimlarni alohida bosqichlarga ajratish.

Qabul mezoni — ikkala rol kelishilgan amallarni o‘z sahifasidan yakunlaydi va natija qayta ochilganda saqlanadi.

## Stage 7 — Asosiy mahsulotni qabul qilish · 0.7.0

Maqsad — staging muhitida asosiy oqimlar o‘zaro ulanib ishlashini tekshirish.

- [ ] Test akkauntlarida nashr, katalog, yozishma, profil, taklif hamda kelishilgan hamjamiyat va yarmarka oqimlarini o‘tish.
- [ ] AI provayder kalitlarisiz asosiy oqimlarni takrorlash va topilgan to‘siqlarni yopish.

Qabul mezoni — asosiy mahsulot uchun kelishilgan sinovlar AI xizmatlarisiz o‘tadi. Shu tekshiruvdan keyin AI integratsiyasi boshlanadi.

### Mahsulot ko‘lami va alohida relizlar

Hamjamiyat, yarmarka, tanlovlar, media-chat va hamkorlik qabul ko‘lamiga kiradi. Media-chat uchun matn va portfolio ishiga qo‘shimcha ravishda rasm, audio, video va fayl yuborish sinovlari rejalashtiriladi. Qabul tekshiruvlari tegishli relizda bajariladi.

- Guruh chatlari va kanallar bitta relizda chiqariladi.
- Birgalikdagi Studio boshqa relizda chiqariladi. Bir vaqtda yoki navbat bilan tahrirlash tartibi ochiq.

Ikki relizning versiyasi va tartibi keyin belgilanadi.

## Keyingi AI integratsiyasi

Quyidagi tartib reja taklifi. Agent uchun amal ro‘yxati va har bir kichik bosqich hajmi Stage 7 dan keyin belgilanadi.

| Mo‘ljal | Ish | Qabul mezoni |
|---|---|---|
| 0.8.0 | Katalogdagi tabiiy til qidiruvi | Kalit so‘z va gap ko‘rinishidagi so‘rovlar haqiqiy katalog natijalarini beradi. Mos yozuv yo‘qligi va xizmat xatosi alohida ko‘rsatiladi. |
| 0.9.0 | Chap paneldagi yordamchining dastlabki imkoniyatlari | Yordamchi sayt bo‘yicha savolga javob beradi, mos katalog ishlarini topadi va ularga havola qaytaradi. |
| 0.10.0 | Agentda dastlabki tahrirlash va yuborish amallari | Kelishilgan amallar odatiy sahifa bilan bir xil server ruxsatlari asosida ishlaydi. Agent bajarilgan amalni faqat muvaffaqiyatdan keyin bildiradi. Qolgan amallar bo‘limma-bo‘lim rejalashtiriladi. |
| 0.11.0 | Studio’da eskizdan jonli statik render | Saqlangan test eskizidan natija olinadi va qayta ochiladi. Render xatosida eskiz hamda qo‘lda portfolio yuritish oqimi saqlanadi. |

### Avvalgi AI sinovlari

- [x] Gemini orqali sintetik matn tarjimasi va eskiz tahlilini jonli API’da tekshirish.
- [x] Replicate’da akkaunt va `google/nano-banana-2` model ma’lumotini o‘qish. Jonli render uchun kredit yoki budjet qarori AI bosqichiga ko‘chirildi.
