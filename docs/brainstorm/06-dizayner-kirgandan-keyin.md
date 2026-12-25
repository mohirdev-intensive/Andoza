# Dizayner kirgandan keyingi tajriba

2026-12-25. Bosh sahifaga kirish yo‘li tasdiqlangan. Andoza Canvas loyihasi `andoza-dizayner-paneli`. Qamrov: dizayner platformaga kirgach ochiladigan sahifa, shu sahifada ko‘rinadigan amallar va keyingi bo‘limlar.

## Hozirgi holat

- Dizayner uchun Bosh sahifa mavjud. Unda «Ish yuklash», «Yangi eskiz», Studio qoralamalari, profil holati, takliflar, arizalar, portfolio statistikasi, tanlov va xabarlar bor. Ushbu bo‘limlar foydalanuvchini tegishli sahifaga olib boradi. [Bosh sahifa kodi](../../projects/modalink/components/pages/home.tsx)
- Kirish yoki onboarding oqimida maxsus manzil ko‘rsatilmasa, ayrim yo‘llar dizaynerni odatda Studio’ga olib boradi. Profil to‘ldirilgandan keyin dastlabki ishlarni yuklash qadami bor. Uni o‘tkazib yuborish mumkin. [Sahifa yo‘nalishlari](../../projects/modalink/lib/page-data/loaders.ts) · [Birinchi ishlarni yuklash](../../projects/modalink/components/auth/first-works.tsx)
- Bosh sahifadagi «Ish yuklash» ham dastlabki ishlar formasini ochadi. Bu forma yuklash vaqtida AI tahlilini chaqiradi. Yangilangan TZ bo‘yicha tayyor ishni yuklash va nashr qilish AI xizmatisiz ishlashi kerak. [Yuklash kodi](../../projects/modalink/lib/onboarding.ts) · [F10 talabi](../PRD.md#3-talablar-va-qabul-misollari)
- Saqlangan desktop skrinshoti eski qidiruv maydonini ko‘rsatadi. `hamjamiyat` branchida Bosh sahifa va Studio’ning yuqori qidiruvi olib tashlangan. [Saqlangan skrinshot](../../projects/modalink/docs/bosh-sahifa/dizayner-1440.png)

## Bitta Bosh sahifa

Profil to‘ldirilgach va odatiy qayta kirishda dizayner Bosh sahifaga keladi. **ASSUMPTION.** Agar foydalanuvchi himoyalangan sahifani ochib, o‘sha yerdan kirgan bo‘lsa, xavfsiz qaytish manzili saqlanadi.

| Holat | Yuqorida ko‘rinadiganlar | Dizayner nima qila oladi |
|---|---|---|
| Ma’lumot hali yo‘q | «Ish yuklash» va «Yangi eskiz». Qoralama, Yangiliklar va Portfolio bo‘limlarida bo‘sh holat ko‘rinadi. | Tayyor ishni yuklab tahrirlaydi va nashr qiladi yoki Studio’da chizishni boshlaydi. |
| Ma’lumot bor | Xuddi shu amallar va bo‘limlar. Qoralama, xabar, ariza va nashr etilgan ishlar mavjud bo‘lsa, shu joylarda ko‘rinadi. | Qoralamani davom ettiradi, yangi ish yuklaydi, xabarga javob beradi yoki arizasini tekshiradi. |

«Ish yuklash» va «Yangi eskiz» ikkita mustaqil amal. Portfolio havolasi profil va ishlarni ochadi. Katalog va Hamjamiyat navigatsiya orqali ochiladi. Qoralama, xabar va portfolio bo‘limlari ma’lumot paydo bo‘lganda to‘ladi. Takliflar yangi loyihalarni ko‘rish va arizalar holatini tekshirish imkonini beradi. Dizayner menyusidagi hozirgi «Biznes» nomini «Takliflar»ga o‘zgartirish taklif qilindi, chunki u `/takliflar`ni ochadi.

## Maket uchun tekshiruvlar

- Yangi dizayner birinchi ekrandan tayyor ishni yuklash yoki eskiz boshlash yo‘lini topadi. Tayyor ish yuklash uchun AI kaliti ham, Studio loyihasi ham talab qilinmaydi.
- Qaytgan dizayner mavjud qoralamasini va o‘qilmagan xabarini birinchi ekrandan ochadi. Bo‘sh holatda keyingi amal yozuv yoki tugma orqali ko‘rinadi.
- Desktop va mobil ko‘rinishda asosiy amallar yuqorida qoladi. Statistikalar va tavsiyalar tegishli sahifalarga o‘tish yo‘lini to‘sib qo‘ymaydi.

## Canvas maketlari

`andoza-dizayner-paneli`, 5-reviziya. Desktop va mobil maketlarning ma’lumotli va bo‘sh holatlari hamda `bosh-sahifa-otishlari` xaritasi bor. Ikkalasi bir xil Bosh sahifani ko‘rsatadi. Namunaviy ism, ishlar va hisoblar maket uchun yozilgan. [Kirish qarori, 16-savol](../OPEN_QUESTIONS.md)

## Kelishilgan amallar

- «Yangiliklar»dagi xabar yoki ariza qatori aniq suhbat yoki arizani ochadi. Agar qator bir nechta o‘qilmagan xabar sonini ko‘rsatsa, o‘qilmaganlar ro‘yxatini ochadi.
- Bosh sahifada eng so‘nggi tahrirlangan qoralama ko‘rinadi. Qolgan qoralamalarga Studio orqali o‘tiladi. Bo‘sh holatdagi «Yangi eskiz» yuqoridagi asosiy tugma orqali topiladi.
- Desktop va mobil Bosh sahifada oxirgi qoralama, Yangiliklar va Portfolio ko‘rsatiladi. Yangi e’lonlar «Takliflar» bo‘limida ochiladi. [18-savol](../OPEN_QUESTIONS.md)
