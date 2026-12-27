# Portfolio — Andoza (ModaLink)

## 1. Bir jumlada
Andoza moda dizaynerlariga ishlarini portfolio orqali ko‘rsatish, biznes egalariga esa katalogdan mos dizayner topib, u bilan bog‘lanish imkonini beradi.

## 2. Havolalar
- [Jonli sayt](https://modalink-zeta.vercel.app)
- [GitHub reposi](https://github.com/mohirdev-intensive/Andoza)
- Dizayn skrinshotlari — [Dizayner bosh sahifasi](projects/modalink/docs/bosh-sahifa/dizayner-1440.png), [Biznes bosh sahifasi](projects/modalink/docs/bosh-sahifa/biznes-1440.png) va [Hamjamiyat](projects/modalink/docs/design-v2/screens/07-hamjamiyat.png).

## 3. Mening rolim va jarayon
ModaLink loyihasining arxitekturasini o‘zim rejaladim. Foydalanuvchi qaysi ekrandan qayerga o‘tishi, har bir tugma nimani ochishi va bu amallar bir-biriga qanday bog‘lanishini belgiladim. Asosiy texnik ulanishlarni ham o‘zim amalga oshirdim.

## 4. Texnik qarorlar

- Ilova Next.js App Router asosida qurilgan. Lokal demo fayl omboridan, jonli ilova esa Supabase’dan foydalanadi. [Arxitektura](docs/ARCHITECTURE.md)
- Jonli ilova Vercel’ga CLI orqali joylangan. [Deploy va rollback qo‘llanmasi](docs/DEPLOY.md)

## 5. Nimani o‘rgandim

1. **Professional ish uslubi.** Loyiha ishlarini bosqichlarga ajratib rejalash va har bir bosqich natijasini tekshirishni o‘rgandim. [Ish bosqichlari](docs/STAGES.md)
2. **Hujjat yuritish.** Loyiha talablari va texnik qarorlarni yozib borishni o‘rgandim. [Talablar](docs/PRD.md) · [Qarorlar jurnali](docs/decisions.md)
3. **Deploy.** Avval soddaroq loyihalarim uchun GitHub Pages ishlatardim. ModaLink’da Vercel’ni loyihaga ulash va ilovani deploy qilishni o‘rgandim. [Deploy qo‘llanmasi](docs/DEPLOY.md)

## 6. AI bilan qanday ishladim

AI menga asosan kod yozishda yordam berdi. Dizayn qarorlari va uslublarini tez sinab ko‘rishda ham AI katta yordam berdi.

AI javoblarida jiddiy xato sezmadim. Bunga yangi modellardan foydalanganim va promptlarimni imkon qadar aniq yozishga harakat qilganim yordam bergan bo‘lishi mumkin.

[Prompt baholari](ai-log/PROGRESS.md) · [Vaqt va xarajatlar jurnali](ai-log/COSTS.md)

## 7. Eng qiyin qaror

Eng qiyin qaror hosting xizmatini tanlash bo‘ldi. Cloudflare va Vercel o‘rtasida ikkilanib, oxirida ilgari sinab ko‘rmagan Vercel’ni tanladim. Shu loyiha orqali Vercel’da deploy qilishni amalda sinab ko‘rdim.
