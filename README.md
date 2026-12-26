# Andoza

Andoza moda dizaynerlari va biznes egalarini bog‘laydi. Dizayner Bosh sahifadan tayyor ishini AI’siz portfoliosiga yuklaydi yoki Studio’da eskiz boshlaydi. Biznes egasi katalogdan dizayner va ishlarni topadi, portfoliosini ko‘radi va shaxsiy xabar yozadi.

Andoza reposini klon qilganda ilova kodi `projects/modalink/` ichiga tushadi. [Birinchi reliz talablari](docs/PRD.md), [ish bosqichlari](docs/STAGES.md) va [arxitektura](docs/ARCHITECTURE.md) shu repoda yuritiladi.

## Lokal demo

Andoza papkasidan Node.js va npm bilan ishga tushiring. Lokal demo uchun Supabase kalitlari kerak emas.

```bash
npm --prefix projects/modalink ci
DEMO_MODE=true npm --prefix projects/modalink run seed
DEMO_MODE=true npm --prefix projects/modalink run dev
```

Kalitlar kiritilmagan yangi ishchi nusxa lokal demo ma’lumotlarini ishlatadi. Mavjud ilova konfiguratsiyasi va testlar bo‘yicha [ModaLink README](projects/modalink/README.md)ga qarang.

## Mavjud ekranlar

- [Dizayner bosh sahifasi](projects/modalink/docs/bosh-sahifa/dizayner-1440.png)
- [Biznes bosh sahifasi](projects/modalink/docs/bosh-sahifa/biznes-1440.png)
- [Eskiz muharriri](projects/modalink/docs/eskiz-studio/screens/eskiz-1440.png)

[Andoza jonli ilovasi](https://modalink-zeta.vercel.app) · [Deploy va rollback qo‘llanmasi](docs/DEPLOY.md)
