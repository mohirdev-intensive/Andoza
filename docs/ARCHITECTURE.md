# Andoza arxitekturasi

Next.js App Router ilovasi `projects/modalink/` ichida va Andoza reposida kuzatiladi. Batafsil qatlamlar va ma’lumot modeli [ModaLink arxitekturasi](../projects/modalink/docs/architecture.md)da.

## Asosiy oqimlar uchun maqsad

```mermaid
flowchart LR
    B[Biznes egasi] --> K[Katalog matnli qidiruvi]
    K --> P[Dizayner portfoliosi]
    P --> C[Shaxsiy chat]
    D[Dizayner] --> U[Ish faylini yuklash]
    U --> M[Portfolio ma’lumotlarini tahrirlash]
    M --> P
```

Portfolio natijalari ommaga chiqarilgan ishlardan olinadi. Chat yozuvlari suhbatga bog‘liq. Lokal demo fayl ombori va Supabase implementatsiyasi umumiy repository interfeysidan foydalanadi. Profil, tashkilot, takliflar, hamjamiyat va yarmarka odatiy navigatsiya va server amallaridan foydalanadi.

### Amaldagi kod va maqsad orasidagi farq

Onboarding yuklangan rasmni nashr qilishdan avval `analyzeWork` chaqiradi. Ishni nashr qilish yo‘li ham teglar bo‘lmasa tahlilga murojaat qiladi. Stage 3 da qo‘lda kiritilgan ma’lumot bilan nashr qilish yo‘li ushbu bog‘liqlikdan ozod qilinadi. [Onboarding kodi](../projects/modalink/lib/onboarding.ts) · [Nashr qilish yo‘li](../projects/modalink/app/api/works/%5Bid%5D/publish/route.ts)

## Keyingi AI ulanishlari

- Katalog qidiruv maydoni shu katalogning foydalanuvchiga ko‘rinadigan yozuvlarini qaytaradi. Tabiiy til orqali qidiruv ham katalog ruxsatlarini saqlaydi.
- Chap paneldagi agent uchun reja — mavjud server amallarini foydalanuvchi sessiyasi bilan chaqirish. Profil, xabar, taklif va boshqa o‘zgarishlarda server o‘sha amal uchun rol va yozuv ruxsatini tekshiradi. Qaysi amallar agentga berilishi va tasdiq tartibi ochiq.
- Studio eskizi va renderi bir ishning alohida versiyalari. Mavjud demo natijasi va jonli adapter avvalgi tajribani saqlaydi. Jonli renderning qabul sinovi asosiy oqimlardan keyin bajariladi.

Agent integratsiyasining texnik tafsilotlari va AI provayder tanlovi AI bosqichi boshlanganda qayta ko‘rib chiqiladi.
