# Kirish va ro‘yxatdan o‘tish oqimi

2026-12-25. Dizayn holati **ko‘rib chiqish uchun maket**. Andoza Canvas loyihasi `modalink-auth-flow`.

## Sahifalar va o‘tishlar

| Ekran | Amal | Keyingi holat |
|---|---|---|
| Sayt sarlavhasidagi «Kirish» | Bosish | «Kirish» faol bo‘lgan kirish paneli ochiladi. |
| Kirish paneli | ModaLink logini va parolini kiritish yoki Google yoxud Telegram orqali kirishni tanlash | Tanlangan usulga mos mavjud profil ochiladi. Xato bo‘lsa foydalanuvchi panelda qoladi va xabarni ko‘radi. |
| Ro‘yxatdan o‘tish paneli | «Login va parol yaratish», Google yoki Telegramni tanlash | Birinchi tanlov ModaLink login-paroli formasini ochadi. Google yoki Telegram tasdig‘idan so‘ng yangi foydalanuvchi rol tanlashga o‘tadi. Bekor qilinsa ro‘yxatdan o‘tish paneli ochiladi. |
| Login va parol yaratish | Gmail manzilidan alohida login, parol va parol takrorini kiritish | Gmail manzilini bog‘lash qadami ochiladi. |
| Gmail manzilini bog‘lash | Gmail manzilini kiritish va kelgan kodni tasdiqlash | Rol tanlash ochiladi. |
| Rol tanlash | «Dizayner» yoki «Biznes egasi»ni tanlab davom etish | Har uchala usul bir xil rol tanlash qadamiga keladi va tanlangan rolning profil formasiga o‘tadi. |
| Rolga mos profil | Profilni to‘ldirish | Dizayner bosh sahifasiga yoki biznes ish maydoniga o‘tadi. Kabinet tarkibi 3-savolda ochiq. |

**ASSUMPTION.** Panel ilk bor ochilganda «Kirish» faol. Maketda mustaqil ro‘yxatdan o‘tish avval login-parol yaratadi, Gmail manzilini tasdiqlaydi va keyin rol tanlashga o‘tadi. Mavjud akkauntlarning o‘tishi va qo‘shimcha kirish usulini bog‘lash [13-savolda](../OPEN_QUESTIONS.md) ochiq.

## Canvas maketlari

`modalink-auth-flow`, 6-reviziya. Kirish, ro‘yxatdan o‘tish, rol tanlash, mobil holatlar va Gmail kodi orqali ModaLink parolini tiklash maketlari mavjud. Google va Telegram tugmalari kirish hamda ro‘yxatdan o‘tish panellarida turadi.

## Parolni tiklash

1. ModaLink login-paroli formasida «Parolni unutdingizmi?»ni bosish.
2. ModaLink loginiga bog‘langan, tasdiqlangan Gmail manzilini kiritish va kod so‘rash.
3. Bir martalik kodni kiritib tasdiqlash. Kod xato, muddati tugagan yoki ishlatilgan bo‘lsa, shu ekranda qayta urinish yoki yangi kod so‘rash mumkin.
4. Yangi ModaLink parolini ikki marta kiritish, saqlash va kirish paneliga qaytish.

ModaLink loginiga ega foydalanuvchi tiklashda mavjud loginini ishlatadi va yangi parol o‘rnatadi. Google yoki Telegram orqali ro‘yxatdan o‘tgan foydalanuvchi kirish panelidan o‘sha xizmatni tanlaydi. [13-savol](../OPEN_QUESTIONS.md)

## Kod yuborish maketlari

- Mustaqil ro‘yxatdan o‘tishda `royxat-gmail` va `royxat-gmail-kod` Gmail manzilini bog‘lash, kod yuborish va rol tanlashga o‘tishni ko‘rsatadi.
- Tiklashda `tiklash-gmail` bog‘langan manzilni kiritishni, `tiklash-yuborilmoqda` so‘rov holatini, `tiklash-kod-gmail` kod kiritish va qayta yuborishni ko‘rsatadi.
- `xabar-kod-gmail` xat namunasi. Xatda ModaLink nomi, amal maqsadi va namunaviy bir martalik kod bor.

## Qabul holatlari

- Mavjud foydalanuvchi kirishda rolni qaytadan tanlamaydi. Noto‘g‘ri ma’lumot kiritilganda «Login yoki parol noto‘g‘ri» ko‘rinadi.
- Login-parol, Google va Telegram yo‘llarining har biri yangi foydalanuvchini rol tanlashga olib keladi. Login-parol yaratgan foydalanuvchi shu ma’lumot bilan, Google yoki Telegram foydalanuvchisi esa o‘sha xizmat bilan mavjud profiliga qayta kiradi. Provayderdan bekor qaytish panelga olib keladi va qayta urinish mumkin.
- Panelda ikki bo‘limga o‘tish va panelni yopish aniq ko‘rinadi. Mobil ko‘rinishda panel, maydonlar va tugmalar bitta ustunda joylashadi.

Amaldagi kirish sahifasida email havolasi va Google yo‘li bor. Login-parol, Telegram va yangi o‘tishlar ushbu dizayn bosqichida rejalashtirildi. [Amaldagi forma](../../projects/modalink/components/auth/sign-in-form.tsx)
