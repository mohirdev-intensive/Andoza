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

## 2026-12-27 — Lokal demo buyruqlari va Tailwind

- **Faza / stage:** 6, topshirish oldidan README’ni tekshirish.
- **Qaror / vaziyat:** README’dagi `--webpack` parametri olib tashlandi. Loyiha Tailwind uchun Turbopack loaderini ulagan.
- **Nega:** Webpack sinovida server ishladi, ammo stil qoidalari yuklanmagani sabab kirish ekranidagi rasm tugmani yopib qoldi.
- **Muqobil:** Webpack uchun alohida Tailwind konfiguratsiyasi kerak bo‘lardi.
- **Tekshiruv savoli:** Nega health endpoint muvaffaqiyatli javob bersa ham tugmani brauzerda sinash kerak?
- **Holat:** needs review

## 2026-12-27 — Topshirishdan oldin alohida lokal demo

- **Faza / stage:** 4, Hamjamiyat va asosiy oqimlarni qabul qilish.
- **Qaror / vaziyat:** Demo uchun alohida vaqtinchalik lokal ombor ishlatildi. Supabase va AI kalitlari jarayon uchun bo‘shatildi, shuning uchun mahalliy sozlama fayllari o‘z holicha qoldi.
- **Nega:** Demo ma’lumotlari haqiqiy akkauntlar bazasiga yozilmaydi. Test akkauntlari va javoblari mahalliy muhitda qayta yaratiladi.
- **Muqobil:** Alohida staging loyihasida haqiqiy auth va Supabase integratsiyasini ham tekshirish mumkin.
- **Tekshiruv savoli:** Health javobidagi qaysi ikkita qiymat tekshiruv lokal demo omborida ketayotganini tasdiqlaydi?
- **Holat:** needs review

## 2026-12-26 — Ikkita yarmarka uchun umumiy tafsilot paneli

- **Faza / stage:** 4, Yarmarka dizayni.
- **Qaror / vaziyat:** Bitta panel tuzilishi ikkita haqiqiy tadbir ma’lumoti bilan chizildi. Tavsiya bo‘lsa, uchrashuv amali panel pastida ko‘rinadi.
- **Nega:** Bir xil joylashuv turli nom, dastur va stendlar sonida ham ishlashini ko‘rish mumkin. Kartadan ochilgan qatnashuvchi sahifada qoladi.
- **Muqobil:** Har tadbir uchun maxsus maket yoki uchrashuvlar uchun alohida ekran, agar tadbir shakllari keskin farq qilsa, qulayroq bo‘lishi mumkin.
- **Tekshiruv savoli:** Bir xil panel tuzilishi ikki tadbirda ishlashini tasdiqlash uchun qaysi farqli ma’lumotlar ko‘rib chiqildi?
- **Holat:** needs review

## 2026-12-26 — Yarmarka ma’lumotlari va uchrashuv holatlarini ajratish

- **Faza / stage:** 4, Yarmarka dizayni.
- **Qaror / vaziyat:** Tadbir maketida ro‘yxatdan o‘tish, dastur va stendlar turadi. Ro‘yxatdan o‘tgan dizayner uchun uchrashuvlar alohida holatda ko‘rsatiladi.
- **Nega:** Tadbirga borishni o‘ylayotgan odam sana va joyni qidiradi. Qatnashuvchi band qilingan uchrashuv va keyingi bo‘sh vaqtni ko‘rishi kerak.
- **Muqobil:** Barcha boshqaruvlar bir ekranda bo‘lsa tez o‘tiladi, ammo foydalanuvchi o‘ziga tegishli amalni ko‘proq element orasidan topadi.
- **Tekshiruv savoli:** Band qilingan uchrashuv nima uchun tavsiya qilingan vaqtlardan oldin turadi?
- **Holat:** needs review

## 2026-12-26 — Takliflar dizaynini foydalanuvchining ishiga moslash

- **Faza / stage:** 4, Takliflar maketlari.
- **Qaror / vaziyat:** Dizaynerga keng taklif kartalari, biznesga jadval chizildi. Taklif tafsilotida qaror uchun kerakli ma’lumot brifdan oldin turadi.
- **Nega:** Dizayner bir necha biznes taklifini solishtiradi, biznes esa o‘z e’lonining holati va boshqaruv amalini tez topishi kerak.
- **Muqobil:** Ikkala rolga ham bir xil kartalar ishlatish dizaynni bir xillashtiradi, lekin takliflar ko‘payganda holatlarni solishtirish qiyinlashadi.
- **Tekshiruv savoli:** Biznesga jadval qulay bo‘lsa, kichik ekranda shu satrdagi qaysi maydonlar birinchi ko‘rinishi kerak?
- **Holat:** needs review

## 2026-12-26 — Git repozitori va Vercel build papkasi

- **Faza / stage:** 4, deploydan keyingi aniqlashtirish.
- **Qaror / vaziyat:** Andoza va `projects/modalink` uchun Git ildizi bir xil. Eski ModaLink GitHub reposi alohida mavjud. Vercel production buildi Andoza commitidagi ilova papkasidan CLI orqali yuborilgan.
- **Nega:** Git ildizi qaysi repoda tarix saqlanishini, Vercel build papkasi esa qaysi ilova fayllari qurilishini belgilaydi.
- **Muqobil:** Git integratsiyasi orqali import qilinsa, Vercel Andoza `main` branchidan `projects/modalink` build papkasini tanlaydi.
- **Tekshiruv savoli:** Vercel loyiha build papkasini o‘zgartirish Git tarixini qayerda saqlashga ta’sir qiladimi?
- **Holat:** needs review

## 2026-12-26 — Vercel buildi va production domenini alohida boshqarish

- **Faza / stage:** 4, Hamjamiyat deploy tekshiruvi.
- **Qaror / vaziyat:** CLI production buildni domenni bog‘lamasdan tayyorladi. Build tayyor bo‘lgach production domeni unga o‘tkazildi va HTTP so‘rovlari yuborildi.
- **Nega:** Vercel yangi buildni tayyorlayotganda eski ilova ommaviy domenda ishlab turdi. Avvalgi deploy manzili rollback uchun saqlandi.
- **Muqobil:** Git integratsiyasi ulangach push production buildni avtomatik boshlashi mumkin.
- **Tekshiruv savoli:** Build tayyor bo‘lishi va production domeni unga o‘tishi qanday farqlanadi?
- **Holat:** needs review

## 2026-12-25 — Sozlamalarni serverda egasiga bog‘lash

- **Faza / stage:** 4, Hamjamiyat maketlarini ilovaga ko‘chirish.
- **Qaror / vaziyat:** Xona sozlamasi faqat yaratuvchiga, tanlov sozlamalari esa tashkilot a’zosiga ochiladi. Tanlov qoralamasini e’lon qilishda server joriy holat va muddatni yozuvni yangilash vaqtida tekshiradi.
- **Nega:** Tugmani interfeysda yashirishning o‘zi ruxsatni himoya qilmaydi. Ikki so‘rov bir paytda kelsa ham e’lon qilingan tanlov qoralama sifatida qayta yozilmaydi.
- **Muqobil:** Har bir formaga alohida ruxsat tizimi yaratish o‘rniga mavjud profil va tashkilot tekshiruvlaridan foydalanildi.
- **Tekshiruv savoli:** Xona sozlamasi tugmasini yashirishdan tashqari server nega xona egasini tekshiradi?
- **Holat:** needs review

## 2026-12-25 — Postdagi amallarni bitta qatorda jamlash

- **Faza / stage:** 4, Hamjamiyat Lenta maketi.
- **Qaror / vaziyat:** Yoqtirish, izohlar soni va ulashish surat ostida bir qatorda. AI tavsiyasi muallif qatorida kichik belgi bilan ko‘rsatiladi.
- **Nega:** Amallar bir joyda topiladi va takroriy yozuvlar olib tashlanganda suratga ko‘proq e’tibor tushadi.
- **Muqobil:** Izohlar uchun alohida qator ularni ko‘proq ko‘zga tashlaydi va ko‘proq vertikal joy oladi.
- **Tekshiruv savoli:** Izohlar soni ikki marta ko‘rinsa, foydalanuvchi uchun qanday chalkashlik paydo bo‘lishi mumkin?
- **Holat:** needs review

## 2026-12-25 — Bir xil navigatsiyada uch xil kontent tuzilishi

- **Faza / stage:** 4, Hamjamiyat maketlari.
- **Qaror / vaziyat:** Xonalar taqqoslash uchun ikki ustunda, tanlov muddat va sovrin bilan bir blokda, yangiliklar esa sarlavha va manzilga o‘tish amali bilan chizildi.
- **Nega:** Turli sahifalarda foydalanuvchi turli ma’lumot asosida qaror qiladi. Umumiy navigatsiya esa bo‘limlar orasida yo‘l topishni osonlashtiradi.
- **Muqobil:** Hammasiga bir xil karta tartibi ishlatish tezroq, ammo faol tanlov muddatini yoki xonalar orasidagi farqni ko‘rishni qiyinlashtiradi.
- **Tekshiruv savoli:** Xonalar uchun a’zolar soni va tanlovlar uchun muddat nima sababdan birinchi ekranda bo‘lishi kerak?
- **Holat:** needs review

## 2026-12-25 — Post formasi uchun alohida ochiladigan oyna

- **Faza / stage:** 4, Hamjamiyat Lentasi.
- **Qaror / vaziyat:** «Post yaratish» tugmasi bosilganda yozish formasi alohida ochiladigan desktop maket chizildi.
- **Nega:** O‘qish uchun kirgan odamga postlar tezroq ko‘rinadi. Yozishni boshlash amali o‘z nomi bilan topiladi.
- **Muqobil:** Doim ochiq forma post yozishni bir bosqichga qisqartiradi va har safar Lentadan joy oladi.
- **Tekshiruv savoli:** Qaysi holatda doim ko‘rinadigan forma foydalanuvchi uchun qulayroq bo‘lishi mumkin?
- **Holat:** needs review

## 2026-12-25 — Kengroq Lenta uchun suratni ramkaga moslash

- **Faza / stage:** 4, Hamjamiyat desktop maketi.
- **Qaror / vaziyat:** 1440 px maketdagi Lenta uchun 960 px ustun tanlandi. Suratlar shu kenglikka mos ramkada asosiy obyekti ko‘rinadigan qilib qirqildi.
- **Nega:** Kengroq ramka kiyim detallarini kattaroq ko‘rsatadi. Suratni cho‘zish kiyim siluetini buzadi.
- **Muqobil:** Suratni to‘liq sig‘dirish qirqishni kamaytiradi, ammo ramkada bo‘sh joy qolishi mumkin.
- **Tekshiruv savoli:** Keng ramkaga moslashda surat cho‘zilsa kiyim silueti qanday o‘zgaradi?
- **Holat:** needs review

## 2026-12-25 — Tavsiya qilingan dizaynerning ishini Lenta ichida ko‘rsatish

- **Faza / stage:** 4, Hamjamiyat Lenta maketi.
- **Qaror / vaziyat:** Tavsiya postlar orasida o‘sha kenglikda, to‘liq portfolio surati va ishga o‘tish tugmasi bilan chiqadi. Maketdagi filtr nomi «Siz uchun».
- **Nega:** Dizayner tavsiya qilingan odam bilan tanishishdan oldin uning uslubini ishning o‘zidan ko‘radi.
- **Muqobil:** Ixcham profil tavsiyasi kam joy oladi, ammo uning ishlarini baholash uchun yana profilga o‘tish kerak.
- **Tekshiruv savoli:** Tavsiya yorlig‘i va portfolio ishiga havola qanday ikki vazifani bajaradi?
- **Holat:** needs review

## 2026-12-25 — Portfolio rasmlarini Lenta postida ko‘rsatish

- **Faza / stage:** 4, Hamjamiyat Lenta maketi.
- **Qaror / vaziyat:** Maketda postning birinchi surati to‘liq kenglikda. Bir necha suratli post uchun karusel va joriy surat raqami chizildi.
- **Nega:** Kiyim silueti va mato detallari kattaroq ko‘rinadi. Raqam postda yana surat borligini bildiradi.
- **Muqobil:** Yonma-yon rasmlar ikki variantni darhol solishtirishni osonlashtiradi, lekin rasmga ajratilgan kenglik kamayadi.
- **Tekshiruv savoli:** Qaysi holatda dizaynerga karusel o‘rniga yonma-yon tasvirlar qulay bo‘ladi?
- **Holat:** needs review

## 2026-12-25 — Navigatsiya va post yozish amalini joylashuv bilan ajratish

- **Faza / stage:** 4, Hamjamiyat Lenta maketi.
- **Qaror / vaziyat:** Bo‘lim havolalari sarlavha ostiga, filtrlar post formasidan keyin, yordamchi kartalar o‘ng ustunga joylandi.
- **Nega:** Bo‘limlar qayerga olib borishi, filtrlar qaysi postlarga ta’sir qilishi va postni qayerdan yozish mumkinligi ko‘zga tezroq tashlanadi.
- **Muqobil:** Navigatsiyani sarlavhaning o‘ngida qoldirish keng joydan foydalanadi, lekin chapdagi Lenta amallari bilan o‘qish tartibi ikkiga bo‘linadi.
- **Tekshiruv savoli:** Bo‘lim havolalari bilan Lenta filtrlari sahifaning qaysi qismini o‘zgartiradi?
- **Holat:** needs review

## 2026-12-25 — Mobil menyuni keyingi qatorga o‘tkazish

- **Faza / stage:** 4, Hamjamiyat navigatsiyasi.
- **Qaror / vaziyat:** To‘rtta bo‘lim havolasi tor ekranda `flex-wrap` bilan keyingi qatorga o‘tadi.
- **Nega:** 375 px kenglikda menyu avval 7 px tashqariga chiqardi. Qatorga o‘tishga ruxsat berish bilan havolalar ekranga sig‘adi.
- **Muqobil:** Gorizontal aylantirish havolalarni bir qatorda ushlab turadi, foydalanuvchi qolgan bo‘limlarni ko‘rish uchun menyuni surishi kerak bo‘ladi.
- **Tekshiruv savoli:** `flex-wrap` menyuning keng va tor ekranda joylashuviga qanday ta’sir qiladi?
- **Holat:** needs review

## 2026-12-25 — Lokal ko‘rik uchun alohida demo ombori

- **Faza / stage:** 4, dizayner Bosh sahifasini lokal ko‘rish.
- **Qaror / vaziyat:** Lokal server vaqtinchalik omborga tayyor demo profillarini yuklab ishga tushirildi.
- **Nega:** Portfolio ma’lumotlari darhol ko‘rinadi va sinovdagi tahrirlar mavjud loyiha ma’lumotlariga aralashmaydi.
- **Muqobil:** Avvalgi lokal ombor undan oldingi tajribani davom ettirish kerak bo‘lganda qulay.
- **Tekshiruv savoli:** `LOCAL_DATA_DIR` boshqa papkaga yo‘naltirilganda fayllar qayerga yoziladi?
- **Holat:** needs review

## 2026-12-25 — Takroriy portfolio yuklashda bitta ishni saqlash

- **Faza / stage:** 4, dizayner Bosh sahifasi va portfolio yuklash.
- **Qaror / vaziyat:** Qo‘lda yuklashda ilova bitta so‘rov IDsi bilan rasmni va ishni bog‘laydi. Rasm va muqova yozilgach ish nashr qilinadi.
- **Nega:** Tarmoq uzilib, foydalanuvchi qayta urinsa, server o‘sha ishga qaytadi. Tayyorlanayotgan ish katalogga chiqmaydi.
- **Muqobil:** Har bir so‘rovga yangi ish yaratish oddiy, ammo muvaffaqiyatli yuborilgan so‘rovning javobi yo‘qolsa dublikat qoldirishi mumkin.
- **Tekshiruv savoli:** Qayta yuborishda bir xil yuklash IDsi nimaga kerak?
- **Holat:** needs review

## 2026-12-25 — Bir xil vazifani uch xil joylashuvda tekshirish

- **Faza / stage:** 4, Hamjamiyat Canvas maketlari.
- **Qaror / vaziyat:** To‘rt bo‘lim Tahririyat, Ustaxona va Klub variantlarida chizildi. Navigatsiya joyi va fikr so‘rash oqimi har birida farq qiladi.
- **Nega:** Bir xil a’zo vazifasini turli joylashuvlarda solishtirish navigatsiya va asosiy amalni qayerdan topish osonligini baholashga yordam beradi.
- **Muqobil:** Bir joylashuv uchun turli rang palitralarini sinab ko‘rish mumkin. Bu tuzilma tasdiqlangach vizual uslub tanlash uchun mos keladi.
- **Tekshiruv savoli:** Har uch variantda «Fikr so‘rash»ni qayerdan boshlash mumkin?
- **Holat:** needs review

## 2026-12-25 — Maketda birinchi amalni mahsulot vazifasiga moslash

- **Faza / stage:** 4, Hamjamiyat Canvas maketlari.
- **Qaror / vaziyat:** Lentada «Fikr so‘rash» asosiy amal sifatida, A/B variantli post esa fikr yig‘ish namunasi sifatida chizildi.
- **Nega:** Dizayner kirishi bilan fikr so‘rashni qayerdan boshlashini ko‘radi. To‘rt ekranda bir xil navigatsiya bo‘limlar orasida o‘tishni tanish qiladi.
- **Muqobil:** Barcha bo‘limlarga havolalari bor umumiy Hamjamiyat ekranidan boshlash mumkin. Bo‘limlarni birvarakayiga tanishtirish ustuvor bo‘lganda shu yechim mos keladi.
- **Tekshiruv savoli:** Lentaga kirgan dizayner birinchi qarashda qanday amalni topishi kerak?
- **Holat:** needs review

## 2026-12-25 — Hamjamiyat ekranini foydalanuvchi oqimi orqali loyihalash

- **Faza / stage:** 4, Hamjamiyat dizayni.
- **Qaror / vaziyat:** Birinchi qoralama uchun portfolio ishini Lentada ulashish va izoh olish oqimi taklif qilindi.
- **Nega:** Bitta aniq oqimda kirish nuqtasi, asosiy amal, saqlangan natija va xato holati ko‘rinadi. Mavjud sahifa va forma bu oqimni tekshirish uchun tayanch beradi.
- **Muqobil:** Hamjamiyat bo‘limlariga yo‘naltiradigan umumiy sahifadan boshlash mumkin. Bu dastlab barcha bo‘limlarni ko‘rsatish muhim bo‘lsa mos keladi.
- **Tekshiruv savoli:** Post muvaffaqiyatli joylanganini qaysi natija orqali tekshiramiz?
- **Holat:** needs review

## 2026-12-25 — Umumiy Topbar’dagi qidiruvni sahifaga bog‘lash

- **Faza / stage:** 4, Hamjamiyat branchidagi dastlabki UI o‘zgarishi.
- **Qaror / vaziyat:** `Topbar` joriy manzilga qarab qidiruv formasini render qiladi. Bosh sahifa va Studio’da forma chiqmaydi.
- **Nega:** Sahifalar bir xil `Topbar` ishlatadi. Shart bitta joyda tursa, menyu va profil tugmalari bilan bog‘liq kodni takrorlashga hojat qolmaydi.
- **Muqobil:** Har bir sahifaga alohida header qo‘yish mumkin. Sahifalarning header tuzilishi keskin farq qilsa, bu yondashuv mos keladi.
- **Tekshiruv savoli:** Brauzerda yon menyu orqali Studio’dan Katalogga o‘tganda `Topbar` qidiruvni qaysi ma’lumotga qarab ko‘rsatadi?
- **Holat:** needs review

## 2026-12-25 — Provayder akkaunti va ModaLink logini

- **Faza / stage:** 4, parolni tiklash maketi.
- **Qaror / vaziyat:** Gmail manzilini mustaqil ro‘yxatdan o‘tishda tasdiqlash kelishildi. Faqat Google yoki Telegram bilan ro‘yxatdan o‘tgan foydalanuvchiga birinchi ModaLink parolini yaratganda login ham tanlash taklif qilindi.
- **Nega:** Masalan, Telegram orqali kiradigan dizaynerda keyingi kirish formasiga yozadigan ModaLink logini bo‘lmasligi mumkin. Login va birinchi ModaLink paroli bir qadamda yaratilsa, foydalanuvchi ikkalasiga ham ega bo‘ladi.
- **Muqobil:** ModaLink login-parolini keyin profil sozlamalarida alohida ulash.
- **Tekshiruv savoli:** ModaLink logini bor foydalanuvchi parolni tiklaganda qaysi maydonni yangidan to‘ldiradi?
- **Holat:** needs review

## 2026-12-25 — Kirish nomi va parolni tiklash kanali

- **Faza / stage:** 4, parolni tiklash maketi.
- **Qaror / vaziyat:** Dasturchi tiklash kodini akkauntga bog‘langan Telegram yoki Gmail orqali yuborishni belgiladi. Mustaqil login-parol bilan ochilgan akkaunt uchun Gmail’ni oldindan bog‘lash va tasdiqlash taklif qilindi.
- **Nega:** ModaLink logini alohida nom. Gmail orqali tiklash uchun akkauntning tiklash manzili oldindan ma’lum bo‘lishi kerak.
- **Muqobil:** Tiklash kanalini foydalanuvchi tanlaydigan oqimda ham tanlangan kanalni oldindan bog‘lash va tasdiqlash kerak bo‘ladi.
- **Tekshiruv savoli:** ModaLink loginini o‘zi yaratgan foydalanuvchiga tiklash kodi qaysi manzilga boradi?
- **Holat:** needs review

## 2026-12-25 — Mustaqil login va provayder orqali kirish

- **Faza / stage:** 4, kirish oqimi maketi.
- **Qaror / vaziyat:** Dasturchi ModaLink login-paroli, Google va Telegram uchta kirish va ro‘yxatdan o‘tish usuli ekanini aniqlashtirdi. Bu Google yoki Telegramdan keyin majburiy login-parol yaratish taklifini almashtiradi.
- **Nega:** Foydalanuvchi o‘zi tanlagan usul bilan qayta kira oladi. Rol tanlash uchala yangi akkauntga ham tegishli.
- **Muqobil:** Har bir akkauntga ModaLink login-parolini majburiy yaratish qo‘shimcha qadam talab qiladi.
- **Tekshiruv savoli:** Telegram orqali ro‘yxatdan o‘tgan dizayner keyingi safar qaysi tugmani bosadi?
- **Holat:** needs review

## 2026-12-25 — Ro‘yxatdan o‘tishdan keyingi qayta kirish

- **Faza / stage:** 4, kirish oqimi maketi.
- **Qaror / vaziyat:** Google yoki Telegram orqali akkauntini tasdiqlagan yangi foydalanuvchiga rol tanlashdan keyin ModaLink login-parolini yaratish qadami taklif qilindi.
- **Nega:** Mavjud akkauntlar uchun kelishilgan login-parol oynasidan foydalanish uchun yangi foydalanuvchi qayerda bu ma’lumotlarni olishi oqimda ko‘rinishi kerak.
- **Muqobil:** Login-parolni ro‘yxatdan keyin profil sozlamalarida yaratish mumkin. Bunda foydalanuvchi birinchi sessiya tugashidan avval uni o‘tkazib yuborishi mumkin.
- **Tekshiruv savoli:** Google orqali ro‘yxatdan o‘tgan yangi dizayner keyingi safar ModaLink’ka qaysi ma’lumot bilan kiradi?
- **Holat:** needs review

## 2026-12-25 — Asosiy foydalanuvchi oqimi va AI bog‘liqligi

- **Faza / stage:** 4, Stage 3 rejasi.
- **Qaror / vaziyat:** Avval dizaynerning AI talab qilmaydigan ish yuklash va portfolio nashri oqimini tekshiramiz. Keyin katalog va yozishmagacha bo‘lgan yo‘lni yakunlaymiz.
- **Nega:** Tayyor ishi bor dizayner faylni darhol ko‘rsata oladi. AI kalitlari bo‘lmagan sinov majburiy tahlil kabi yashirin bog‘liqliklarni ko‘rsatadi.
- **Muqobil:** Eskizdan jonli render oqimini birinchi yakunlash uchun provayder kirishi va sifat sinovi oldin kerak bo‘lardi.
- **Tekshiruv savoli:** Nega portfolio nashrini `DEMO_MODE=false` va AI kalitlarisiz sinaymiz?
- **Holat:** needs review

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
