# Andoza

Andoza moda dizaynerlari va biznes egalarini bog‘laydi. Dizayner Bosh sahifadan tayyor ishini AI’siz portfoliosiga yuklaydi yoki Studio’da eskiz boshlaydi. Biznes egasi katalogdan dizayner va ishlarni topadi, portfoliosini ko‘radi va shaxsiy xabar yozadi.

Andoza reposini klon qilganda ilova kodi `projects/modalink/` ichiga tushadi. [Birinchi reliz talablari](docs/PRD.md), [ish bosqichlari](docs/STAGES.md) va [arxitektura](docs/ARCHITECTURE.md) shu repoda yuritiladi.

## Lokal demo

Andoza papkasidan Node.js va npm bilan ishga tushiring. Quyidagi buyruqlar demo ma’lumotlarini vaqtinchalik lokal omborga yozadi.

```bash
npm --prefix projects/modalink ci
(
  export DEMO_MODE=true LOCAL_DATA_DIR="$(mktemp -d)"
  export NEXT_PUBLIC_SUPABASE_URL= NEXT_PUBLIC_SUPABASE_ANON_KEY=
  export NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY= SUPABASE_SERVICE_ROLE_KEY=
  export GEMINI_API_KEY= REPLICATE_API_TOKEN=
  npm --prefix projects/modalink run seed &&
    npm --prefix projects/modalink run dev -- --webpack --hostname 127.0.0.1
)
```

[Lokal demo](http://127.0.0.1:3000) ochilgach, **Kirish** sahifasida rolni tanlang. Dizayner uchun `malika@demo.modalink.uz`, biznes uchun `ikat@demo.modalink.uz` emailini kiriting.

- Dizayner sifatida **Bosh sahifa → Ish yuklash** orqali rasm yuklang va ishni nashr qiling. **Hamjamiyat → Post yaratish** orqali post joylang yoki profildan g‘oya xonasini boshqaring.
- Biznes sifatida **Katalog** orqali dizayner portfolio sahifasini oching va xabar yuboring. **Takliflar** bo‘limidan taklif yoki **Profil → Hamjamiyat** bo‘limidan tanlov e’lon qiling.

Ilova konfiguratsiyasi va test buyruqlari [ModaLink README](projects/modalink/README.md)da.

## Mavjud ekranlar

- [Dizayner bosh sahifasi](projects/modalink/docs/bosh-sahifa/dizayner-1440.png)
- [Biznes bosh sahifasi](projects/modalink/docs/bosh-sahifa/biznes-1440.png)
- [Eskiz muharriri](projects/modalink/docs/eskiz-studio/screens/eskiz-1440.png)

[Andoza jonli ilovasi](https://modalink-zeta.vercel.app) · [Deploy va rollback qo‘llanmasi](docs/DEPLOY.md)
