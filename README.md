# Andoza · ModaLink

Moda dizaynerlari ishlarini nashr qiladigan, biznes egalari esa mos dizaynerni topib, u bilan bog‘lanadigan veb-platforma.

**v0.2.1** · Next.js · TypeScript · Supabase

[Jonli sayt](https://modalink-zeta.vercel.app) · [Dizayn galereyasi](docs/design/README.md) · [Lokal ishga tushirish](#lokal-ishga-tushirish)

## Mahsulot

Hamkorlikka dizayner izlayotgan biznes egasi avval ish namunalarini ko‘rishi, keyin muallif bilan bog‘lanishi kerak. Andoza katalog, portfolio va shaxsiy yozishmani bitta joyga jamlaydi.

### Dizayner uchun

Dizayner tayyor rasmini **Bosh sahifa → Ish yuklash** orqali portfoliosiga nashr qiladi yoki **Studio**’da yangi eskiz boshlaydi. Bosh sahifadan qoralamalar, nashr qilingan ishlar va yangiliklarga o‘tish mumkin.

![Dizayner bosh sahifasida ish yuklash, qoralama va portfolio bo‘limlari](projects/modalink/docs/bosh-sahifa/dizayner-1440.png)

### Biznes egasi uchun

Biznes egasi **Katalog**da ishlar va dizaynerlarni qidiradi, dizayner portfoliosini ochadi va shaxsiy xabar yozadi. **Takliflar** bo‘limidan loyiha uchun taklif e’lon qiladi.

![Biznes egasining Andoza bosh sahifasi](projects/modalink/docs/bosh-sahifa/biznes-1440.png)

### Studio va Hamjamiyat

Studio’da eskiz chizish, matoni sinash va ish versiyalarini saqlash mumkin. Hamjamiyatda dizaynerlar ishlarini ulashadi, fikr oladi va g‘oya xonalariga qo‘shiladi.

[Eskiz muharriri skrinshoti](projects/modalink/docs/eskiz-studio/screens/eskiz-1440.png) · [Hamjamiyat maketlari](docs/design/README.md#hamjamiyat)

## Texnik tuzilma

| Qism | Vazifasi |
| --- | --- |
| `projects/modalink/app/`, `projects/modalink/components/` | Next.js App Router sahifalari, React komponentlari va server API marshrutlari |
| `projects/modalink/lib/data/` | Jonli muhitda Supabase, lokal demoda fayl ombori |
| `projects/modalink/supabase/migrations/` | Ma’lumotlar bazasi sxemasi va kirish ruxsatlari |
| `docs/design/` | Dizayn tizimi, Canvas maketlari, mobil variantlar va eskizlar |

## Lokal ishga tushirish

**Kerakli vositalar** — Git, npm va Node.js 24 yoki 26. Lokal demo ma’lumotlarni vaqtinchalik papkaga yozadi va tayyor AI natijalaridan foydalanadi.

```bash
git clone https://github.com/mohirdev-intensive/Andoza.git
cd Andoza
npm --prefix projects/modalink ci

(
  export DEMO_MODE=true LOCAL_DATA_DIR="$(mktemp -d)"
  export NEXT_PUBLIC_SUPABASE_URL= NEXT_PUBLIC_SUPABASE_ANON_KEY=
  export NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY= SUPABASE_SERVICE_ROLE_KEY=
  export GEMINI_API_KEY= REPLICATE_API_TOKEN=
  npm --prefix projects/modalink run seed &&
    npm --prefix projects/modalink run dev -- --hostname 127.0.0.1
)
```

Quyidagi rol havolasidan kirib, demo emailini yozing va **Kirish** tugmasini bosing. Lokal demoda email tasdiqlashsiz kirish mumkin. Dizayner **Bosh sahifa**ga, biznes egasi **Takliflar**ga o‘tadi.

| Rol | Demo email | Sinab ko‘rish |
| --- | --- | --- |
| [Dizayner](http://127.0.0.1:3000/kirish?rol=dizayner) | `malika@demo.modalink.uz` | Bosh sahifa → Ish yuklash → Nashr qilish |
| [Biznes egasi](http://127.0.0.1:3000/kirish?rol=biznes) | `ikat@demo.modalink.uz` | Katalog → Dizayner portfoliosi → Xabar yozish |

## Tekshiruv va deploy

Hujjat tekshiruvi uchun Python 3 kerak.

```bash
npm --prefix projects/modalink run typecheck
npm --prefix projects/modalink test
python3 scripts/docs_check.py
```

Jonli ilova Vercel va Supabase’da ishlaydi. Muhit o‘zgaruvchilari va brauzer testlari ilova README’sida, deploy va rollback ketma-ketligi esa deploy qo‘llanmasida bayon qilingan. [Ilova README’si](projects/modalink/README.md) · [Deploy qo‘llanmasi](docs/DEPLOY.md)

## Loyiha hujjatlari

[Talablar](docs/PRD.md) · [Arxitektura](docs/ARCHITECTURE.md) · [Ish bosqichlari](docs/STAGES.md) · [Qarorlar](docs/decisions.md) · [Changelog](CHANGELOG.md) · [Portfolio](PORTFOLIO.md)

<sub>Mohirdev’ning <a href="guide/README.md">end-to-end loyiha shabloni</a> asosida tayyorlangan.</sub>
