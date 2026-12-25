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
