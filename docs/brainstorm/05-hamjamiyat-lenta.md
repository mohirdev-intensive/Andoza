# Hamjamiyatning kirish ekrani va Lenta oqimi

2026-12-25 · `hamjamiyat` branchi · Andoza Canvas `andoza-hamjamiyat`, 3-reviziya

## Mavjud holat

`/hamjamiyat` Lenta bilan ochiladi. Hamjamiyat navigatsiyasida Lenta, G‘oya xonalari, Tanlovlar va Yangiliklar bor. Lentada post yozish, portfolio ishlarini biriktirish, hamkor qidirish, yoqtirish, izoh yozish va so‘rovnomada ovoz berish amallari mavjud. Yon panelda xonalar, faol tanlov va hamkor tavsiyalari chiqadi. Bu ro‘yxat amaldagi kod va test ssenariylariga asoslangan.

Kelishilgan reliz tartibiga ko‘ra, guruh chatlari va kanallar bir relizda chiqadi. Birgalikdagi Studio uchun alohida reliz ko‘zda tutilgan.

| Bo‘lim | Hozirgi imkoniyat va chegarasi |
|---|---|
| Lenta | Mehmon umumiy postlarni o‘qiy oladi. Kirgan foydalanuvchi matnli post yoki hamkorlik e’loni yozadi, izoh qoldiradi va yoqtiradi. Dizayner o‘zining nashr qilingan ishlarini biriktiradi. Studio’dan ish variantlarini ovoz berishga chiqarish mumkin. |
| G‘oya xonalari | Mavjud mavzuli xonalarni ko‘rish, qo‘shilish, chatda yozish, moodboard va biriktirilgan portfolio ishlarini ko‘rish mumkin. Dizayner xonadagi bitta dizayner bilan umumiy Studio ishi boshlashi mumkin. A’zo o‘zi guruh yoki kanal ochishi uchun alohida oqim ko‘rinmadi. |
| Tanlovlar | Tanlov shartlari, yuborilgan ishlar va natijalar ko‘rinadi. Dizayner ish topshirishi va ruxsat etilgan ishga ovoz berishi mumkin. Tashkilot a’zolari baholash va natijani e’lon qilish amallariga ega. Yangi tanlov yaratish yo‘li hozir tashkilot hisobini talab qiladi. |
| Yangiliklar | Alohida filtr orqali mavjud moda yangiliklari o‘qiladi. Oddiy post formasi yangilik turini nashr qilmaydi. |

## Kelishilgan vazifa

Hamjamiyatning asosiy vazifasi — dizaynerga o‘z ishiga fikr olishda yordam berish. Oddiy postga izoh olish, ish variantlarini so‘rovnomaga chiqarish va mavzuli xonadagi muhokama shu maqsadga xizmat qiladi.

## Birinchi oqim taklifi

**ASSUMPTION.** Hamjamiyatga kirganda mavjud Lenta asosiy ekran bo‘lib turadi. Birinchi maketda dizaynerning portfolio ishini ulashishi va boshqa a’zodan fikr olishi tekshiriladi. Amallar AI xizmatlarisiz bajarilishi kerak.

1. Dizayner chap menyudan **Hamjamiyat**ni ochadi va Lentada so‘nggi postlarni ko‘radi.
2. Post maydoniga savol yoki qisqa izoh yozadi, xohlasa portfolio ishini biriktiradi, so‘ng maketdagi **Fikr so‘rash** tugmasini bosadi.
3. Saqlangach post muallifi, matni va biriktirilgan ishi bilan Lentada ko‘rinadi.
4. Boshqa a’zo ishni ochadi yoki postga izoh yozadi. Sahifa qayta ochilganda post va izoh saqlanadi.

## Canvas maketlari

Canvas 3-reviziyasida to‘rt bo‘lim uch xil desktop variantda chizildi. Har bir variantda yuqori qidiruv maydoni olib tashlandi. Oldingi to‘rt ekran 2-reviziya tarixida saqlangan. Ismlar, postlar, sana va sovrin qiymati namunaviy ma’lumotlar.

2026-12-25. Dasturchi uch variantni ma’qullamadi va tanaffus so‘radi. 3-reviziya ko‘rilgan variantlar sifatida saqlandi. Keyingi suhbatda yangi maketdan oldin vizual yo‘nalish kelishiladi.

| Variant | Joylashuv |
|---|---|
| Tahririyat | Gorizontal navigatsiya, katta sarlavha va tasvirlar, Lentada ish variantlari yonida izohlar ustuni. |
| Ustaxona | Qorong‘i fon, chapda Hamjamiyat bo‘limlari va o‘ngda joriy bo‘limga tegishli panel. |
| Klub | Yumshoq fon, to‘rtta navigatsiya kartasi, Lentada fikr so‘rash formasi va kelgan fikrlar uchun alohida ustunlar. |

| Ekran | Maketdagi asosiy holat |
|---|---|
| Lenta | «Fikr so‘rash» amali, A/B variantli post va izohlar. |
| G‘oya xonalari | Mavzuli xonalar, qo‘shilish va eskiz muhokamasi. |
| Tanlovlar | Faol tanlov shartlari, ish topshirish amali va yakunlangan tanlov natijasi. |
| Yangiliklar | Moda yangiligi va so‘nggi maqolalar. |

### Batafsil loyihalash uchun holatlar

| Ekran yoki holat | Ko‘rinadigan elementlar |
|---|---|
| Lenta, mobil | Navigatsiya, post yozish maydoni va kartalar bitta ustunda. Biriktirilgan ishni va izohlarni kartadan ochish mumkin. |
| Post yozish | Matn, ixtiyoriy portfolio ishi, **Fikr so‘rash** tugmasi va yuborilayotgan holat. Xatodan keyin matn va tanlangan ish qolishi kerak. |
| Bo‘sh lenta yoki filtr | Natija yo‘qligi tushunarli ko‘rsatiladi. Filtr faol bo‘lsa, umumiy lentaga qaytish amali beriladi. |

## Ochiq qarorlar

- Hamjamiyatga kirganda Lenta ochilsinmi yoki asosiy ekran xonalar, tanlovlar va boshqa bo‘limlarga yo‘naltiradigan umumiy sahifa bo‘lsinmi? [14-savol](../OPEN_QUESTIONS.md#ochiq-savollar-va-kutilayotgan-qarorlar)
- Lenta postlarini dizayner va biznesning ikkalasi ham yozadimi? Mehmon Lentani o‘qiy oladimi? [15-savol](../OPEN_QUESTIONS.md#ochiq-savollar-va-kutilayotgan-qarorlar)

## Ishni davom ettirish

2026-12-25. Dasturchi lokal ko‘rikdan keyin `hamjamiyat` branchida Hamjamiyat ustida ishlashni davom ettirishni tasdiqladi.

Lokal Chrome tekshiruvida mehmon Lentadagi postni ko‘rdi va unga post formasi ko‘rsatilmadi. Dizayner «Loyiha»ni ochib, mavjud portfolio ishini biriktirish uchun tanladi. Hozirgi formadagi tugma «Joylash» deb yozilgan.

Birinchi maket uchun taklif — Bosh sahifada ishlatilgan rang, shrift va komponentlarga tayangan holda Lenta ekranida «Fikr so‘rash», portfolio ishini tanlash va postdagi izohlarni ko‘rsatish. Qabul mezoni: bitta dizayner portfolio ishini ulashadi, boshqa a’zo izoh yozadi, sahifa yangilangach ikkalasi ham ko‘rinadi. Taklif tasdiqlanishi kerak. Qolgan rollarning post yozish va o‘qish huquqlari ochiq savollarda turibdi.

Mobil ko‘rikda 375 px kenglikda bo‘limlar menyusi 7 px tashqariga chiqdi. Havolalarga keyingi qatorga o‘tish imkoniyati berildi. O‘zgarishdan keyin Chrome’da to‘rtta bo‘lim 320, 375, 768 va 1440 px kenglikda ekranga sig‘di.

## Tartiblangan Lenta maketi

2026-12-25. Dasturchi mavjud `/hamjamiyat` sahifasida joylashuvni tartiblashni so‘radi. `andoza-hamjamiyat` Canvas loyihasining 5-reviziyasidagi `lenta-tartibli-desktop` maketi ko‘rik uchun tayyor. Oldingi maketlar Canvas tarixida saqlangan.

Sahifa sarlavhasi ostida bo‘lim havolalari bir qatorga joylandi. Post formasi filtrlar va postlardan oldin turadi. So‘rovnoma, tanlov, g‘oya xonalari, hamkor tavsiyalari va trend mavzular o‘ng ustunga bir xil kenglikda joylandi. Yuqori qidiruv maydoni avvalgi Canvas talabiga muvofiq chizilmadi. Namuna postlari va kartalari amaldagi demo tarkibiga asoslangan.

Canvas renderi tekshirildi. Bu desktop maketi. Ilovaga tatbiq etish ko‘rikdan keyin ko‘rib chiqiladi.

## Surat markazida Lenta maketi

2026-12-25. Dasturchi Lentani Instagram lentasiga o‘xshatishni so‘radi. `andoza-hamjamiyat` Canvas loyihasining 6-reviziyasidagi `lenta-surat-markazida-desktop` maketida portfolio surati postning butun ichki kengligida ko‘rsatiladi. Muallif surat ustida, yoqtirish, izoh, ulashish va post matni esa surat ostida. Bir nechta surat uchun bitta katta rasmni navbatma-navbat ko‘rsatadigan karusel maketda taklif qilindi. Andoza navigatsiyasi va o‘ngdagi yordamchi kartalar 5-reviziyadagi tuzilishga tayangan.

Desktop renderi va SVG eksporti tekshirildi. 5-reviziyadagi tartiblangan Lenta ham Canvas’da alohida maket sifatida saqlangan.

## «Siz uchun» — tavsiya Lentadagi portfolio ishi sifatida

2026-12-25. Dasturchi So‘rovnoma, Faol tanlov, G‘oya xonalari va Trend mavzular kartalarini Lentaning o‘ng tomonidan olib tashlashni so‘radi. 7-reviziyadagi `lenta-siz-uchun-desktop` maketida o‘ng ustun olib tashlandi va Lenta markazga joylandi. AI hamkor tavsiyasi postlar orasida Feruza Ergashevaning «Zamonaviy atlas talqini» portfolio ishi sifatida ko‘rsatildi. Karta odatiy post bilan bir xil kenglikda. Surat ostida «Ishni ko‘rish» amali bor.

Yorliq uchun «Siz uchun» tanlandi. Ko‘rsatilgan tavsiyaning joyi va mazmuni maket namunasi. Tavsiya chastotasi va tanlash mezonlari ochiq savollarda qoldi. Avvalgi desktop maketlar Canvas’da saqlangan.

2026-12-25. Dasturchi Lentani kengaytirishni so‘radi. Canvas 9-reviziyasida 1440 px desktop maketidagi Lenta ustuni 660 px dan 960 px gacha kengaytirildi. Post formasi, odatiy postlar va AI portfolio tavsiyasi bir chiziqqa tushirildi. Kengroq suratlar asl nisbatni buzmasdan yangi ramkaga moslab qirqildi. Preview va SVG eksporti tekshirildi.

## Post yaratish oynasi

2026-12-25. Dasturchi «Bugun nima ustida ishlayapsiz?» kartasining vazifasini so‘radi va post joylash shakli bu ko‘rinishda bo‘lmasligi kerakligini aytdi. Amaldagi karta Lentaga matnli post yozish, portfolio ishlarini biriktirish yoki hamkorlik e’loni berish uchun xizmat qiladi.

Canvas 10-reviziyasida ikki holat chizildi. `lenta-ixcham-post-tugmasi-desktop` maketida filtrlar qatoridagi «+ Post yaratish» tugmasidan keyin darhol postlar boshlanadi. `lenta-post-yaratish-oynasi` maketida shu tugma ochadigan forma, portfolio ishini biriktirish va «Joylash» amali ko‘rsatilgan. Ikkala desktop renderi va SVG eksporti tekshirildi.

## G‘oya xonalari, Tanlovlar va Yangiliklar maketlari

2026-12-25. Dasturchi Lentaning joriy ko‘rinishini hozircha qabul qildi va qolgan uch bo‘limni tartiblashni so‘radi. `andoza-hamjamiyat` Canvas loyihasining 12-reviziyasida uchta 1440 × 960 px desktop maketi saqlandi. Navigatsiya keng Lentadagi joylashuvga mos. Kartalardagi nomlar va qiymatlar lokal demo ma’lumotlariga asoslangan.

| Bo‘lim | Birinchi ekranda ko‘rinadigan ma’lumot va amal |
|---|---|
| G‘oya xonalari | To‘rtta xona ikki ustunda. Har birida mavzu, qisqa izoh, a’zolar soni va xonani ochish amali. |
| Tanlovlar | Atlas Moda tanlovida qabul holati, topshirish muddati, sovrin va tafsilotga o‘tish amali. E’lon qilingan natija yo‘q holati pastda. |
| Yangiliklar | Yarmarka va Ikat Atelier e’loni alohida blokda. Yarmarka sahifasi va brend profiliga o‘tish maketda taklif qilindi. |

Dasturchi tavsiya qilgan manbalar 2026-12-25 kuni ko‘rib chiqildi. Apple HIG asosidagi qo‘llanmadan matn kontrasti va doimiy navigatsiya, Emilning UI qo‘llanmasidan qisqa matn qatorlari va bosish holatlarini keyingi implementatsiyada tekshirish, AI for UI’dan uzun sarlavha va bo‘sh ro‘yxat holatlarini tekshirish olindi. [Apple Design Skill](https://github.com/dickwu/apple-design-skill) · [Emil UI Cheatsheet](https://github.com/emilkowalski/skills/blob/main/ui-cheatsheet.md) · [AI for UI: Break UI](https://aiforui.dev/skills/break-ui)

Uch desktop renderi va SVG eksporti tekshirildi. Uzun yangilik sarlavhasi rasmga tegmaydi, tanlov natijasi bo‘sh holatda aniq ko‘rinadi. Mobil ko‘rinish, klaviatura, bosish holatlari va animatsiyalar ilovada sinovdan o‘tadi.

## Qolgan bo‘limlar uslubidagi Lenta

2026-12-25. Dasturchi 12-reviziyadagi uch bo‘limning minimal tuzilishini ma’qullab, Lentani ham shu yo‘nalishda qayta chizishni so‘radi. 13-reviziyadagi `lenta-minimal-desktop` maketida 960 px ustun, filtrlar, «Post yaratish» tugmasi va Lenta ichidagi to‘liq kenglikdagi AI tavsiyasi saqlandi. Post amallari bitta qatorda, AI tavsiyasi esa muallif qatorida kichik belgi bilan ko‘rinadi. Desktop renderi va SVG eksporti tekshirildi.

## Maketlarni ilovaga ko‘chirish

2026-12-25. Dasturchi to‘rtta maketni ma’qulladi. Ilovada Lenta, G‘oya xonalari, Tanlovlar va Yangiliklar bir xil bo‘lim navigatsiyasidan foydalanadi. Lentada tavsiya qilingan dizaynerning nashr qilingan ishi postlar orasida chiqadi. «Post yaratish» profildagi formani ochadi. Xona yaratish va sozlash ham profil orqali bajariladi. Biznes tashkiloti profilda tanlov qoralamasini tayyorlaydi, e’lon qiladi va arizalarni boshqaradi.

Yangiliklar o‘qish uchun chiqariladi. Administrator orqali nashr qilish keyingi admin panel bosqichiga qoldirildi.
