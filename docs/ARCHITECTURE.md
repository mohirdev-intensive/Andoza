# Andoza arxitekturasi

Next.js App Router ilovasi `projects/modalink/` ichida va Andoza reposida kuzatiladi. Batafsil qatlamlar va ma’lumot modeli [ModaLink arxitekturasi](../projects/modalink/docs/architecture.md)da.

## Birinchi reliz oqimlari

```mermaid
flowchart LR
    B[Biznes egasi] --> K[Katalog matnli qidiruvi]
    K --> P[Dizayner portfoliosi]
    P --> C[Shaxsiy chat]
    D[Dizayner] --> S[Konva eskiz paneli]
    S --> V[Eskiz versiyasi]
    V --> R[Serverdagi AI render]
    R --> A[Saqlangan render versiyasi]
```

Portfolio natijalari ommaga chiqarilgan ishlardan olinadi. Chat yozuvlari suhbatga bog‘liq. Studio eskizi va renderi bir ishning alohida versiyalari. Lokal demo fayl ombori va Supabase implementatsiyasi umumiy repository interfeysidan foydalanadi. Demo yasama render bilan ishlaydi, jonli rejimda server AI adapteriga murojaat qiladi.

Katalog, profil va chat mavjud yo‘llardan foydalanadi. Auth, loyiha va fayl ruxsatlari amaldagi server qatlamida qoladi. Jonli xizmat muhiti va deploy rejasi reliz oldidan kelishiladi.
