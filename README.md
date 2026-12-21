# Andoza

Andoza moda dizaynerlari va biznes egalarini bog‘laydi. Biznes egasi katalogdan mos dizayner va ishlarni topadi, portfoliosini ko‘radi va shaxsiy xabar yozadi. Dizayner Studio’da eskiz chizishi va undan statik AI tasvirini olishi mumkin.

Loyiha kodi va uning Git tarixi `projects/modalink/` ichida. [Birinchi reliz talablari](docs/PRD.md), [ish bosqichlari](docs/STAGES.md) va [arxitektura](docs/ARCHITECTURE.md) shu ish maydonida yuritiladi.

## Lokal demo

Yangi nusxada, Supabase kalitlari kiritilmagan holda, Node.js va npm bilan ishga tushiring.

```bash
cd projects/modalink
npm ci
DEMO_MODE=true npm run seed
DEMO_MODE=true npm run dev
```

Kalitlar kiritilmagan yangi ishchi nusxa lokal demo ma’lumotlarini ishlatadi. Mavjud ilova konfiguratsiyasi va testlar bo‘yicha [ModaLink README](projects/modalink/README.md)ga qarang.

## Mavjud ekranlar

- [Dizayner bosh sahifasi](projects/modalink/docs/bosh-sahifa/dizayner-1440.png)
- [Biznes bosh sahifasi](projects/modalink/docs/bosh-sahifa/biznes-1440.png)
- [Eskiz muharriri](projects/modalink/docs/eskiz-studio/screens/eskiz-1440.png)

Ommaviy reliz manzili hali e’lon qilinmagan.
