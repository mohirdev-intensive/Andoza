# Andoza — Product Requirements Document

- **Versiya** 0.2 · **Sana** 2026-12-25 · **Holat** asosiy mahsulot oqimlari AI integratsiyasidan oldin bajariladi.

## 1. Muammo va maqsad

Andoza moda dizaynerlari va biznes egalariga bir platformada ishlarni ko‘rish, uslub bo‘yicha bir-birini topish va hamkorlik boshlash imkonini beradi. Dizayner uchun platforma eskiz yaratish, ishlarini ko‘rsatish, hamjamiyatda tanishish va birgalikda loyiha qilish joyi ham bo‘ladi.

## 2. Rollar va asosiy ssenariylar

| Rol | Asosiy ssenariy |
|---|---|
| Biznes egasi | Akkaunt ochadi, profil va shaxsiy ish maydoni bo‘lgan kabinetidan foydalanadi. Katalog lentasida uslubga mos ishni topadi, kartadan dizayner portfoliosiga o‘tadi va shaxsiy xabar yozadi. Loyiha uchun dizayner kerak bo‘lsa, «E’lonlar»da e’lon joylaydi. Kabinet tarkibi keyin aniqlanadi. |
| Dizayner | Profilini tugatgach va odatiy qayta kirishda Bosh sahifaga tushadi. U yerdan portfolio, Studio, katalog, xabarlar va hamjamiyatga o‘tadi. Tayyor ish yoki eskizini yuklab, portfoliosini yuritadi, boshqa foydalanuvchilar bilan yozishadi va tanlovga ish topshiradi. Studio’da eskiz chizish hamda keyingi AI render bosqichi alohida oqim. [Bosh sahifa maketlari](brainstorm/06-dizayner-kirgandan-keyin.md) |
| Tanlov tashkilotchisi | Biznes egasi yoki dizayner sifatida mavzu va talablarni e’lon qiladi, topshirilgan ishlarni ko‘rib chiqadi va natijani belgilaydi. Sovrin yoki budjet shartlarini tashkilotchi belgilaydi. |

## 3. Talablar va qabul misollari

Quyidagi jadval mahsulot tavsifini aks ettiradi. Texnik yechim, reliz ketma-ketligi va ochiq chegaralar [ochiq savollarda](OPEN_QUESTIONS.md) ko‘rsatilgan.

| ID | Talab | Qabul misoli |
|---|---|---|
| F01 | Biznes akkaunti, kirish, profil, kabinet va o‘z e’lonlari. Dizaynerning alohida Bosh sahifasi va ommaviy portfoliosi. Yangi va qaytgan dizayner uchun Bosh sahifa bir xil tuzilmada ochiladi. | Har ikkala holatda «Ish yuklash» va «Yangi eskiz» yuqorida. Qoralama, yangiliklar va portfolio o‘z joyida turadi hamda ma’lumot bo‘lmaganda bo‘sh holatni ko‘rsatadi. Katalog va Hamjamiyatga navigatsiyadan o‘tiladi. Biznes egasi o‘z kabinetiga kiradi va katalogdan topilgan dizayner ishlarini ko‘radi. |
| F02 | Ikkala rol uchun umumiy katalog lentasi. Loyihalar, dizaynerlar va ularning portfoliosiga o‘tish. Dizaynerga katalog kashfiyot muhiti bo‘lib xizmat qiladi. | Dizayner lentada boshqa dizaynerlarning ishlarini ko‘radi. Biznes egasi ish kartasidan muallif portfoliosiga o‘ta oladi. |
| F03 | Katalogning yuqori qidiruv maydonida so‘z va filtrlar orqali ish yoki dizayner topish. Keyingi AI bosqichida shu maydon tabiiy tildagi so‘rovni ham tushunadi. Ovoz va namuna rasm kengroq ko‘lamda qoladi. | «Atlas» kalit so‘zi tegishli ishlarni ko‘rsatadi. AI bosqichida «yozgi atlas liboslarini topib ber» so‘rovi katalogdagi mos ishlarni ko‘rsatadi. Mos ish bo‘lmasa, «Hech narsa topilmadi» chiqadi. |
| F04 | Shaxsiy chatda matn, portfolio ishi, rasm, audio, video va fayl yuborish. Dizaynerlar bir-biri va biznes egalari bilan yozishadi. | Katalogdan topilgan dizaynerga biznes egasi yozadi va loyiha faylini yuboradi. Dizayner shu suhbatdan javob qaytaradi. |
| F05 | A’zolar guruh chatlari va kanallar yarata oladi. Guruh va kanallar bitta alohida relizda chiqadi. Dizaynerlar hamjamiyatda suhbatlashib, uslub bo‘yicha tanisha oladi. | Dizaynerlar ko‘cha uslubi xonasida tanishadi va keyingi muhokama uchun guruh tuza oladi. |
| F06 | Biznes egasi loyiha haqida e’lon chiqaradi va e’lonlarini o‘z bo‘limida ko‘radi. | «Bahorgi kolleksiya uchun dizayner kerak» e’loni joylanadi va kabinetdagi ro‘yxatda ko‘rinadi. |
| F07 | Studio’da eskiz chizish va saqlash. Eskizdan kiyimning o‘zini yoki model ustidagi ko‘rinishini tasvirlash keyingi AI bosqichiga kiradi. Chizish asboblarining minimal to‘plami ochiq. | Dizayner eskizini saqlab, qayta ochadi. AI bosqichida saqlangan eskizdan statik natija yaratib, uni ham qayta ochadi. |
| F08 | Biznes egasi ham, dizayner ham tanlov e’lon qiladi. Ishtirokchilar talab bo‘yicha ish topshiradi, tashkilotchi ishlarni ko‘rib chiqib natijani belgilaydi. | Tashkilotchi mavzu va talablarni kiritadi. Dizayner o‘z ishini tanlovga topshiradi va tashkilotchi uni ko‘ra oladi. |
| F09 | Hamjamiyat orqali bir nechta dizayner bir Studio loyihasida ishlashi uchun umumiy workspace. Birgalikdagi Studio uchun alohida reliz ajratiladi. | Bir uslubga qiziqqan 5–6 dizayner bitta loyihaga qo‘shiladi va o‘sha loyiha ustida ishlaydi. Tahrirlash tartibi ochiq. |
| F10 | Portfolio’ga tayyor ish yoki eskiz rasmini bevosita yuklash, tahrirlash va nashr qilish. Oqim Studio renderi, AI tahlili yoki agentga bog‘liq bo‘lmasligi kerak. | Dizayner AI kalitlari berilmagan muhitda o‘z ishini yuklaydi va nashr qiladi. Boshqa foydalanuvchi uni dizayner portfoliosi va katalog orqali ochadi. |
| F11 | Tashkilot, hamjamiyat va yarmarkaning asosiy amallari o‘z sahifalarida aniq boshqaruv elementlari orqali bajariladi. Boshqa asosiy bo‘limlarda ham xuddi shu qoida amal qiladi. | Biznes egasi tashkilotini tahrirlaydi va taklif yaratadi. Foydalanuvchi hamjamiyat va yarmarkaga o‘z menyusidan o‘tib, ruxsati doirasida tegishli amalni bajaradi. Ilk relizdagi aniq amallar ochiq savollarda belgilanadi. |
| F12 | «Kirish» tugmasi ikki bo‘limli panelni ochadi. Foydalanuvchi o‘zi tanlagan, Gmail manzilidan alohida ModaLink logini va paroli bilan yoki Google yoxud Telegram orqali ro‘yxatdan o‘tadi. Yangi foydalanuvchi «Dizayner» yoki «Biznes egasi» rolini tanlaydi. Uchala usul kirish ekranida ham mavjud. | Login-parol yaratgan foydalanuvchi shu ma’lumot bilan qayta kiradi. Google yoki Telegram orqali ro‘yxatdan o‘tgan foydalanuvchi o‘sha xizmat orqali mavjud profilini ochadi. [Oqim va maketlar](brainstorm/04-auth-entry-flow.md) |
| F13 | «Parolni unutdingizmi?» faqat ModaLink login-paroli bor akkauntlarga tegishli. Bir martalik kod login bilan bog‘langan, tasdiqlangan Gmail manziliga yuboriladi. Google yoki Telegram orqali kiruvchi foydalanuvchi o‘sha provayder orqali o‘z akkauntiga kiradi. | Login egasi Gmail’dagi kodni tasdiqlab, yangi ModaLink parolini saqlaydi. Noto‘g‘ri, ishlatilgan yoki muddati o‘tgan kod bilan parol o‘zgarmaydi. [Tiklash oqimi](brainstorm/04-auth-entry-flow.md#parolni-tiklash) |
| F14 | ModaLink login-paroli bilan ro‘yxatdan o‘tgan foydalanuvchi tiklash uchun Gmail manzilini bog‘laydi va bir martalik kod bilan tasdiqlaydi. | Yangi foydalanuvchi o‘zi tanlagan ModaLink loginini yaratadi, Gmail manzilini tasdiqlaydi va rol tanlaydi. Keyin tiklash kodi shu tasdiqlangan manzilga boradi. [Kod yuborish maketlari](brainstorm/04-auth-entry-flow.md#kod-yuborish-maketlari) |

Dizayner Bosh sahifasida oxirgi tahrirlangan qoralama, Yangiliklar va Portfolio ko‘rinadi. «Davom etish» shu eskizni ochadi. Yangiliklar aniq suhbat yoki arizani ochadi, guruhlangan o‘qilmagan xabarlar esa filtrlangan ro‘yxatni ochadi. Yangi e’lonlar «Takliflar» bo‘limida ko‘rinadi.

## 4. Mahsulotni qurish ketma-ketligi

1. Avval asosiy mahsulot oqimlari. Dizayner tayyor ishini yuklab portfolio tuzadi. Biznes egasi katalogdan ish yoki dizayner topadi, portfoliosini ochadi va xabar yozadi. Profil, tashkilot, takliflar, hamjamiyat va yarmarka o‘z navigatsiyasi va sahifalaridan ishlatiladi.
2. Ushbu oqimlarni AI provayder kalitlarisiz qabul sinovidan o‘tkazish. Har bir rol kutilgan vazifani oddiy menyu, forma va tugmalar orqali bajarishi kerak.
3. Asosiy oqimlar qabul qilingach, AI integratsiyasiga o‘tish. AI qidiruv, chap paneldagi yordamchi va eskiz renderi uchun alohida qabul mezonlari bor.

Asosiy mahsulotning to‘liq qabul ko‘lamiga hamjamiyat, yarmarka, tanlovlar, media-chat va hamkorlik kiradi. Guruh va kanallar bir relizda, birgalikdagi Studio boshqa relizda qabul qilinadi. Aniq reliz versiyalari va batafsil amallar [ochiq savollarda](OPEN_QUESTIONS.md) aniqlanadi.

Hamjamiyatning asosiy vazifasi — dizaynerga o‘z ishiga fikr olishda yordam berish. Birinchi ssenariyda dizayner ishini ulashadi va a’zolarning izohlari yoki variantlar bo‘yicha ovozlarini ko‘radi.

Dizayner Lentada o‘ziga mos ishlarni postlar orasida ko‘radi. AI hamkor tavsiyasi mos dizaynerning portfolio ishini Lentadagi to‘liq karta shaklida ko‘rsatadi va ish sahifasini ochishga imkon beradi. Lentaning yon ustunida So‘rovnoma, Faol tanlov, G‘oya xonalari, Trend mavzular yoki alohida AI tavsiya kartasi turmaydi. [Tavsiya mezonlari ochiq.](OPEN_QUESTIONS.md#ochiq-savollar-va-kutilayotgan-qarorlar)

Hamjamiyat Lenta bilan ochiladi. «Post yaratish» profildagi Hamjamiyat boshqaruviga olib boradi. G‘oya xonasi ham o‘sha yerda yaratiladi va sozlanadi. Tashkilotning biznes akkaunti tanlov qoralamasini, muddatini, sovrinini va baholash ulushini profilda boshqaradi. Yangiliklarni keyinchalik administrator panel orqali nashr qiladi. Hozirgi Yangiliklar sahifasi o‘qish uchun. [Hamjamiyat maketlari](brainstorm/05-hamjamiyat-lenta.md)

**ASSUMPTION.** Ilk versiyada profilini to‘ldirgan a’zo xona yarata oladi. Xona nomi va tavsifini faqat yaratuvchi tahrirlaydi. Tanlovning umumiy sozlamalari qoralamada tahrirlanadi. E’lon qilingach tashkilot arizalar va natijalarni boshqaradi.

**ASSUMPTION.** Qo‘lda portfolio tuzishning boshlang‘ich tarkibi rasm yuklash, nom va tavsif kiritish, muqovani tanlash, tahrirlash va nashr qilishdan iborat. Galereya, formatlar va boshqa maydonlarning ilk bosqichdagi ko‘lami aniqlanishi kerak.

## 5. Keyingi bosqichdagi AI talablari

### Birinchi tur — eskizdan render

- **AI01.** Dizayner saqlangan eskizdan kiyimning o‘zi yoki model ustidagi statik tasvir yaratadi va natijani qayta ochadi. Xato yuz bersa, eskiz saqlanadi va portfolio oqimi ishlaydi.
- Mato va materiallarni kengaytirilgan sinash, model harakati va podium videosi keyingi Studio imkoniyatlari.

### Ikkinchi tur — katalog AI qidiruvi va shaxsiy yordamchi

| ID | Talab | Qabul misoli |
|---|---|---|
| AI02 | Katalogning yuqori maydoni qisqa kalit so‘z va o‘zbekcha tabiiy til so‘rovini qabul qiladi. Natijalar foydalanuvchiga ko‘rinadigan katalog yozuvlariga tegishli bo‘ladi. Mos yozuv yo‘qligida «Hech narsa topilmadi» chiqadi. | «Atlas» va «menga atlasdan yozgi liboslarni topib ber» so‘rovlari mavjud ishlarni ochiladigan kartalarda ko‘rsatadi. Katalogda yo‘q kombinatsiya bo‘sh natija beradi. Qidiruv xatosi alohida xabar bilan beriladi. |
| AI03 | Chap paneldagi shaxsiy AI yordamchi sayt bo‘yicha savollarga javob beradi, tegishli bo‘limga olib boradi hamda foydalanuvchi ruxsatiga mos platforma amallarini bajaradi. Agent amallarini bo‘limma-bo‘lim ulash rejalashtiriladi. | «Yangi eskiz boshlamoqchiman, katalogdan A turdagi ishlarni ko‘rsat» so‘roviga yordamchi katalogdan mos ishlar va ularning havolalarini chiqaradi. Dizayner natijalarni ochib, Studio’da yangi ish boshlay oladi. |

Agent qamroviga katalog va portfolio, profilni tahrirlash, dizaynerga xabar yuborish, yangi taklif yaratish, tashkilot, hamjamiyat va yarmarkadagi amallar kiradi. Masalan, foydalanuvchi mazmunini yozib, dizaynerga xabar jo‘natishni so‘ray oladi. Agent amal bajarilganini server tasdiqlagach bildiradi. Kimga yuborish yoki qaysi yozuvni o‘zgartirish aniq bo‘lmasa, aniqlashtiradi.

**ASSUMPTION.** Agent xabar yuborish, ommaga nashr qilish va o‘chirishdan avval foydalanuvchiga boradigan mazmun yoki ta’sirni ko‘rsatib, tasdiq oladi. Amallar bo‘yicha tasdiq ro‘yxati agent bosqichidan oldin kelishiladi.

## 6. Muvaffaqiyat mezonlari

- Dizayner AI o‘chirilgan muhitda ish yuklaydi, tahrirlaydi va ommaviy portfoliosiga chiqaradi.
- Biznes egasi odatiy katalogdan mos ishni topadi, portfolio orqali dizaynerga yozadi va javob oladi.
- Har bir asosiy bo‘limning qabul sinovi agentga murojaat qilmasdan o‘tadi.
- AI yoqilganda qidiruv haqiqiy yozuvlarga bog‘lanadi, agent faqat foydalanuvchiga ruxsat etilgan amallarni bajaradi, Studio esa natijani tegishli eskiz bilan saqlaydi.

Amaldagi yechim [arxitektura hujjatida](ARCHITECTURE.md), vazifalar tartibi [ish bosqichlarida](STAGES.md), yo‘nalish o‘zgarishi [suhbat qaydida](brainstorm/03-core-flows-before-ai.md) yuritiladi.
