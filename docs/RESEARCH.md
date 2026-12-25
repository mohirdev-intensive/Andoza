# Andoza birinchi relizi bo‘yicha tadqiqot

Manbalar 2026-12-21 kuni tekshirildi.

2026-12-25 kuni ustuvorlik asosiy mahsulot oqimlariga o‘zgardi. Quyidagi AI tadqiqoti avvalgi sinovlar uchun yozilgan. Qayta integratsiya tartibi [ish bosqichlarida](STAGES.md).

## AI provayderlari bo‘yicha yangilanish — 2026-12-24

- Gemini 3.5 Flash-Lite matn va rasm kirishini hamda strukturali matn chiqishini qo‘llaydi. Google narx jadvali mos akkauntlar uchun bepul tarifni ko‘rsatadi. Dizayner sinovida sintetik matn va rasmdan foydalanamiz. [Model hujjati](https://aistudio.google.com/docs/models/gemini-3.5-flash-lite) · [Narxlar](https://aistudio.google.com/docs/pricing#gemini-3.5-flash-lite)
- Replicate’dagi `google/nano-banana-2` rasm referenslari bilan ishlaydi va har bir chiqish uchun narxlanadi. Replicate faqat ayrim modellarga cheklangan bepul sinov beradi. Aynan tanlangan modelga akkaunt bo‘yicha bepul API kirishi tasdiqlanishi kerak. [Model hujjati](https://replicate.com/google/nano-banana-2/readme) · [Billing va bepul limitlar](https://replicate.com/docs/topics/billing#free-limits)

## Kuzatuvlar

- Behance ishlarni sarlavha, teg, ijodkor va soha bo‘yicha qidiradi, odam qidirish uchun alohida natija turini beradi. Loyiha tavsifi qidiruvga kirmaydi. Bu Andoza katalogidagi «Loyihalar» va «Dizaynerlar» rejimlariga mos taqqoslash. [Behance qidiruv qo‘llanmasi](https://help.behance.net/hc/en-us/articles/204483864-Guide-Search-Filter-Creative-Work)
- Dribbble qidiruvdan dizaynerni topish va unga to‘g‘ridan-to‘g‘ri murojaat qilishni qo‘llaydi. Uning namunasi umumiy dizayner bozori, Andoza esa o‘zbekcha moda tavsifi va portfolio ishlariga tayangan holda natija beradi. [Dribbble hiring](https://dribbble.com/hiring)
- Qidiruv sifatini bir xil so‘rovlar va oldindan baholangan natijalar bilan solishtirish mumkin. MRR birinchi mos natijaning o‘rniga, Precision@k esa yuqoridagi k natijadan qanchasi mosligiga qaraydi. Ushbu mezonlarni sinash uchun alohida Elasticsearch serveri kerakligi kelib chiqmaydi. [Elastic ranking evaluation](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-rank-eval)
- Supabase Postgres ichida `tsvector` kalit so‘zlari va pgvector semantik natijalarini birlashtirishni hujjatlashtiradi. ModaLink hozir AI orqali ajratilgan kalit so‘zlar, teglar bo‘yicha zaxira qidiruv va vektorlarni ishlatadi. To‘liq gibrid indeks qo‘shimcha migratsiya va solishtirma sifat testi talab qiladi. [Supabase hybrid search](https://supabase.com/docs/guides/ai/hybrid-search), [ModaLink arxitekturasi](../projects/modalink/docs/architecture.md)
- Konva React misolida erkin chizish vektor chiziqlari sifatida saqlanadi. Bu undo/redo uchun qulay, ko‘p chiziq bilan ishlash esa optimallashtirish talab qiladi. Hozirgi react-konva panelini statik render oqimi uchun ishlatish mumkin. [Konva Free Drawing](https://konvajs.org/docs/react/Free_Drawing.html)
- ModaLink sozlagan fal Nano Banana 2 Edit rasmni referens sifatida oladi. Hujjatda 1K rasm $0.08, boshqa o‘lchamlar uchun koeffitsientlar bor. Demo renderer haqiqiy model sifati yoki narxini tasdiqlamaydi. [fal modeli](https://fal.ai/models/fal-ai/nano-banana-2/edit)
- Supabase Free 500 MB baza va 1 GB fayl xotirasini beradi, faol bo‘lmagan loyiha bir haftada pauza qilinadi. Cloudflare Workers Free cheklangan, Paid tarifi oyiga $5 dan boshlanadi. Haqiqiy reliz uchun xizmatlar sarfi va yuklama alohida tasdiqlanadi. [Supabase pricing](https://supabase.com/pricing), [Cloudflare Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/)

## Tavsiya

Mavjud Next.js, Supabase, react-konva va render adapterini saqlash. Avval katalogdagi top natijalar, amaldagi filtrlar va natijadan chatgacha bo‘lgan bog‘lanishni mavjud demo ma’lumotlarida baholash. Yetarli natija bermaydigan konkret holatlarni tuzatish. Indeks migratsiyasi yoki tashqi qidiruv servisiga o‘tish faqat bazaviy va yangilangan natijalar taqqosida ehtiyoj chiqsa ko‘riladi.

Studio’da chizilgan haqiqiy eskiz bilan demo zanjirini tekshirish. CI tekshiruvi fayl va versiyaning saqlanishini baholaydi. Jonli renderda siluet, rang va muhim bichim detallarining saqlanishini staging sinovida baholash kerak.
