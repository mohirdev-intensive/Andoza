# Andoza — Product Requirements Document

- **Versiya** 0.1 · **Sana** 2026-12-21 · **Holat** birinchi versiya loyihasi, ustuvorliklar muhokamada.

## 1. Muammo va maqsad

Andoza moda dizaynerlari va biznes egalariga bir platformada ishlarni ko‘rish, uslub bo‘yicha bir-birini topish va hamkorlik boshlash imkonini beradi. Dizayner uchun platforma eskiz yaratish, ishlarini ko‘rsatish, hamjamiyatda tanishish va birgalikda loyiha qilish joyi ham bo‘ladi.

## 2. Rollar va asosiy ssenariylar

| Rol | Asosiy ssenariy |
|---|---|
| Biznes egasi | Akkaunt ochadi, profil va kabinetdan foydalanadi, katalog lentasida uslubga mos ishni topadi, kartadan dizayner portfoliosiga o‘tadi va shaxsiy xabar yozadi. Loyiha uchun dizayner kerak bo‘lsa, «E’lonlar»da e’lon joylaydi. |
| Dizayner | O‘z bosh sahifasidan Studio, katalog, xabarlar va hamjamiyatga o‘tadi. Studio’da chizadi, AI orqali rasm yaratadi, ishlarini portfoliosida ko‘rsatadi, boshqa dizaynerlar va biznes egalari bilan yozishadi hamda tanlovga ish topshiradi. |
| Tanlov tashkilotchisi | Biznes egasi yoki dizayner sifatida mavzu va talablarni e’lon qiladi, topshirilgan ishlarni ko‘rib chiqadi va natijani belgilaydi. Sovrin yoki budjet shartlarini tashkilotchi belgilaydi. |

## 3. Talablar va qabul misollari

Quyidagi jadval mahsulot tavsifini aks ettiradi. Texnik yechim, reliz ketma-ketligi va ochiq chegaralar [ochiq savollarda](OPEN_QUESTIONS.md) ko‘rsatilgan.

| ID | Talab | Qabul misoli |
|---|---|---|
| F01 | Biznes akkaunti, kirish, profil, kabinet va o‘z e’lonlari. Dizaynerning alohida bosh sahifasi va ommaviy portfoliosi. | Biznes egasi akkaunt ochib o‘z kabinetiga kiradi. Katalogdan topilgan dizaynerning profilini ochib ishlarini ko‘radi. |
| F02 | Ikkala rol uchun umumiy katalog lentasi. Loyihalar, dizaynerlar va ularning portfoliosiga o‘tish. Dizaynerga katalog kashfiyot muhiti bo‘lib xizmat qiladi. | Dizayner lentada boshqa dizaynerlarning ishlarini ko‘radi. Biznes egasi ish kartasidan muallif portfoliosiga o‘ta oladi. |
| F03 | Uslub, loyiha tavsifi yoki belgilar bo‘yicha aqlli qidiruv. Matn, ovozli so‘rov va namuna rasm orqali mos ish yoki dizayner topish. | «Milliy uslubda kiyim qiladigan dizaynerlar» so‘roviga portfolioda shunday ishlari bor dizaynerlar chiqadi. Qolgan kirish turlari orqali ham ish yoki dizayner topish mumkin. |
| F04 | Shaxsiy chatda matn, portfolio ishi, rasm, audio, video va fayl yuborish. Dizaynerlar bir-biri va biznes egalari bilan yozishadi. | Katalogdan topilgan dizaynerga biznes egasi yozadi va loyiha faylini yuboradi. Dizayner shu suhbatdan javob qaytaradi. |
| F05 | A’zolar guruh chatlari va kanallar yarata oladi. Dizaynerlar hamjamiyatda suhbatlashib, uslub bo‘yicha tanisha oladi. | Dizaynerlar ko‘cha uslubi xonasida tanishadi va keyingi muhokama uchun guruh tuza oladi. |
| F06 | Biznes egasi loyiha haqida e’lon chiqaradi va e’lonlarini o‘z bo‘limida ko‘radi. | «Bahorgi kolleksiya uchun dizayner kerak» e’loni joylanadi va kabinetdagi ro‘yxatda ko‘rinadi. |
| F07 | Minimal Studio professional eskiz chizish panelini hamda eskizdan kiyimning o‘zini yoki model ustidagi ko‘rinishini AI bilan tasvirlashni taqdim etadi. | Dizayner eskiz chizadi, rang beradi va kiyimning tabiiy ko‘rinishdagi statik tasvirini oladi. |
| F08 | Biznes egasi ham, dizayner ham tanlov e’lon qiladi. Ishtirokchilar talab bo‘yicha ish topshiradi, tashkilotchi ishlarni ko‘rib chiqib natijani belgilaydi. | Tashkilotchi mavzu va talablarni kiritadi. Dizayner o‘z ishini tanlovga topshiradi va tashkilotchi uni ko‘ra oladi. |
| F09 | Hamjamiyat orqali bir nechta dizayner bir Studio loyihasida ishlashi uchun umumiy workspace. | Bir uslubga qiziqqan 5–6 dizayner bitta loyihaga qo‘shiladi va o‘sha loyiha ustida ishlaydi. Tahrirlash tartibi ochiq. |

## 4. Birinchi ommaviy reliz

- Biznes egasi katalogda o‘zbekcha matn bilan mos dizaynerni topadi, portfoliosini ochadi va shaxsiy xabar yozadi.
- Dizayner Studio’da eskiz chizadi va undan statik AI rasmi oladi.
- Matnli qidiruv sifati birinchi reliz ishiga kiradi. Ovoz va namuna rasm orqali qidiruv keyingi bosqichga qoldirildi. Kengroq mahsulot ko‘lamidagi boshqa funksiyalar PRDda saqlanadi va ushbu ikki oqimning bajarilish mezoniga kirmaydi.

### Minimal Studio va keyingi imkoniyatlar

Minimal Studio ichida eskiz chizish va eskizdan statik AI rasmi olish aniq belgilandi. Mato va materiallarni kengaytirilgan sinash, modelning harakatini ko‘rsatish va podium videosi keyingi Studio imkoniyatlari sifatida tavsiflandi. Birinchi relizdagi chizish asboblarining aniq to‘plami hali belgilanmagan.

## 5. Muvaffaqiyat mezonlari

- Biznes egasi uslub bo‘yicha mos dizaynerni topa oladi, ishlarini ko‘radi va u bilan bog‘lanadi.
- Dizayner eskizdan namoyish qilishga yaroqli AI rasmini oladi hamda ishini portfolio yoki tanlov orqali ko‘rsatadi.
- Qidiruv sifati, mobil va planshetdagi chizish talablari hamda relizga kiradigan qo‘shimcha oqimlarning mezonlari ko‘lam bilan birga aniqlanadi.

## 6. Mavjud ilova va keyingi ish

Mavjud kod bilan talablarning taqqoslanishi [2026-12-21 suhbat qaydida](brainstorm/02-andoza-first-version.md). Texnik reja uchun amaldagi [ModaLink arxitektura hujjati](../projects/modalink/docs/architecture.md), keyingi **research** va **planning** bosqichlari asos bo‘ladi.
