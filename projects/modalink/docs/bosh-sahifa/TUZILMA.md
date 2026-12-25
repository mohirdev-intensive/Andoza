# Bosh sahifa (kirgandan keyin)

`/` mehmonga landing (hero, "Qanday ishlaydi?"), kirgan foydalanuvchiga esa dashboard ko'rsatadi. Ikkalasi hech qachon birga chiqmaydi.

## Kod
- `app/(marketing)/page.tsx` → `HomeGate`: sessiya aniqlanguncha bo'sh, mehmon → `Landing`, a'zo → `HomePage`.
- `components/pages/home.tsx` → `DesignerView` va `BusinessView`.
- `lib/home.ts` → `designerHome(profile)` va `businessHome(profile)`, `GET /api/page-data/home` (`lib/page-data/loaders.ts`).
- Sahifa mavjud jadvallardan olinadi. Dizayner uchun `works`, `versions`, suhbatlar, bildirishnomalar va `applications` ishlatiladi.
- Test: `e2e/98-bosh-sahifa.spec.ts`. Skrinshotlar: `BOSH_SCREENS=1 npx playwright test e2e/98-bosh-sahifa.spec.ts`.

## Dizayner
| Blok | Manba |
|------|-------|
| Ish yuklash / Yangi eskiz | Qo‘lda portfolio nashri va Studio muharriri |
| Oxirgi qoralama | Egasi tahrirlagan oxirgi Studio qoralamasi |
| Yangiliklar | O‘qilmagan suhbatlar va arizaning o‘qilmagan holat xabari |
| Portfolio | Ommaviy nashr etilgan oxirgi uchta ish |

Profil tugagach va odatiy qayta kirishda Bosh sahifa ochiladi. Oldindan so‘ralgan ichki sahifa bo‘lsa, kirishdan keyin shu manzil ochiladi. Dizaynerning yangi va qaytgan holatlarida sahifa tuzilmasi umumiy. Bo‘sh joylar ma’lumot paydo bo‘lganda to‘ladi. Takliflar alohida bo‘limda ochiladi.

## Biznes
| Blok | Manba |
|------|-------|
| 4 raqam | faol takliflar, yangi javoblar, suhbat bosqichi, tanlanganlar |
| Faol takliflaringiz | har taklif bo'yicha bosqichlar chizig'i + budjetsiz taklifga AI maslahati |
| Siz uchun dizaynerlar | faol takliflar `offer_matches`, hali javob bermaganlar |
| Yangi javoblar | `stage = new`, dizayner + 3 ta ish |
| Yarmarka va tanlovlar | eng yaqin yarmarka (ro'yxatdami), kompaniya tanlovlari |

Tashkiloti yo'q biznes uchun "Tashkilot qo'shish" holati chiqadi.

## Rang
Dizayner Bosh sahifasida binafsha asosiy amallarni, och tuslar esa qoralama va yangiliklar holatini ajratib ko‘rsatadi.
