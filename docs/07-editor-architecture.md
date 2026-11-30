# UX-07-18 — 07 Studio element-tahrirlash arxitekturasi

**Holat:** arxitektura tasdiqlangan; UX-07-18A model va lokal draft saqlashning dastlabki implementatsiyasi qo‘shildi. Yakuniy build tekshiruvi kutilmoqda.  
**Maqsad:** 07 Studio’ni sahna matnini almashtiradigan prototipdan mustaqil elementlar, qatlamlar, vaqt va effektlarni boshqaradigan real video kompozitoriga aylantirish.

## 1. Mavjud kod auditi

Tekshirilgan fayllar:
- `src/App.tsx`
- `src/styles.css`
- `package.json`
- `src/` katalogi

Aniqlangan holat:
1. Asosiy ma’lumot modeli `Scene = { id, title, subtitle, duration }` bilan cheklangan.
2. Preview matni React JSX ichida statik joylashtirilgan; matn va vizual elementlar mustaqil obyekt sifatida saqlanmaydi.
3. Inspector faqat sahna nomi/davomiyligi, subtitle va bitta umumiy animatsiya profilini boshqaradi.
4. Timeline’dagi VIDEO/MATN/EFFEKT yo‘laklari sahna ro‘yxatidan hosil qilingan UI maketi. Ular haqiqiy alohida track yoki element kliplari emas.
5. Timeline’da element kliplarini surish, trim qilish, bir necha qatlamni mustaqil vaqtga qo‘yish yoki keyframe tahriri mavjud emas.
6. Preview ichida element tanlash, sudrab ko‘chirish, resize, rotate va koordinata boshqaruvi mavjud emas.
7. Rang, tipografika, transform va effektlar element darajasida saqlanmaydi.
8. 2D/3D fon kolleksiyasi, fon qatlamlari va 3D fallback tizimi mavjud emas.
9. Undo/redo tugmalari ko‘rinadi, lekin hozirgi kodda haqiqiy history stack bilan bog‘lanmagan.
10. “Saqlash” va autosave xabarlari hozircha haqiqiy loyiha persistence mexanizmini isbotlamaydi.
11. `package.json`da React, TypeScript, Vite va lucide-react bor; canvas manipulation, timeline engine yoki 3D renderer uchun alohida kutubxona hali tanlanmagan.

**Audit xulosasi:** hozirgi 07 — funksional video muharriri emas, sahna/preview UI prototipi. Yangi element funksiyalarini qo‘shishdan oldin ma’lumot modeli va render/timing arxitekturasi yaratilishi shart.

## 2. Taklif etilayotgan umumiy ma’lumot modeli

Ierarxiya:

`Project → Scenes → Tracks → Clips → Elements → Transform / Style / Effects / Keyframes`

- **Project:** loyiha nomi, studiya turi, umumiy davomiylik, aspect ratio, schema versiyasi.
- **Scene:** mustaqil sahna, tartib, davomiylik, o‘zining kompozitsion qatlamlari.
- **Track:** video, matn, shakl, tasvir, fon, effekt kabi elementlar uchun qatlam.
- **Clip:** elementning timeline’dagi vaqt oralig‘i; start, end, trim va z-order.
- **Element:** ekranda ko‘rinadigan real obyekt: text, shape, image, video, 2D background, 3D background, logo va boshqalar.
- **Transform:** normalized x/y, width/height, rotation, scale, anchor, opacity.
- **Style:** rang, gradient, font, stroke, shadow, radius, material parametrlari.
- **Effects:** faqat shu elementga tegishli effektlar ro‘yxati.
- **Keyframes:** vaqtga bog‘langan transform/style/effect qiymatlari.

### 2.1. Vaqt modeli

- Project timeline yagona vaqt manbai bo‘ladi.
- Scene’lar project vaqtida ketma-ket joylashadi.
- Clip’lar sahna ichida yoki umumiy timeline’da aniq start/end qiymatlariga ega bo‘ladi.
- Elementning ko‘rinish vaqti clip intervali bilan boshqariladi.
- Playhead o‘zgarganda preview barcha clip va keyframe qiymatlarini qayta hisoblaydi.
- Drag orqali vaqt o‘zgartirish bilan birga aniq soniya/frame qiymatini qo‘lda kiritish ham bo‘ladi.
- Dastlabki versiyada vaqt birligi sekund va millisekund; keyinchalik FPS asosidagi frame snapping qo‘shiladi.
- 30 soniyalik majburiy cheklov bo‘lmaydi; real texnik chegaralar validatsiya qilinadi.

### 2.2. Joylashtirish modeli

- Preview 9:16 kompozitsion maydon bo‘ladi.
- Element koordinatalari ekran pikseliga emas, 0–1 oralig‘idagi normalized koordinatalarga saqlanadi.
- Tanlangan element uchun selection box, drag handle va resize/rotate handle ko‘rsatiladi.
- Inspector’da X/Y, W/H, rotation, scale va opacity aniq qiymat bilan boshqariladi.
- Touch va mouse pointer bir xil interaction model’dan foydalanadi.
- Elementni qulflash, yashirish va qatlam tartibini o‘zgartirish imkoniyati bo‘ladi.

### 2.3. Effekt va keyframe modeli

- Har bir elementda mustaqil effect stack bo‘ladi.
- Effekt: type, enabled, parameters, start, duration, easing.
- Keyframe: property path, time, value, interpolation/easing.
- Kirish, chiqish va davomiy harakatlar alohida boshqariladi.
- Effektlar bir elementdan boshqasiga ko‘chirilishi mumkin, ammo avtomatik ravishda boshqa elementga tatbiq etilmaydi.
- Preview qiymatlari playhead vaqtida deterministik hisoblanadi.

### 2.4. Fon va render qatlamlari

- 2D background: rang, gradient, rasm, pattern va 2D motion.
- 3D background: tanlanadigan material/scene preset, kamera, chuqurlik va harakat parametrlari.
- 2D va 3D qatlamlar yagona compositing tartibida ishlaydi.
- 3D qatlamni yoqish/o‘chirish va z-order bilan boshqarish mumkin.
- WebGL mavjud bo‘lmasa, foydali 2D fallback ko‘rsatiladi.
- Render adapterlar element turiga qarab ishlaydi; editor data model renderer’dan mustaqil qoladi.

## 3. UI tuzilishi

### Desktop
- Chap: sahna va qatlamlar/layers ro‘yxati.
- Markaz: katta preview/canvas, tanlash va transform boshqaruvlari.
- O‘ng: tanlangan element uchun contextual inspector.
- Past: ko‘p qatlamli timeline, ruler, playhead, clip trim/drag va keyframe belgilar.

### Mobile
- Yuqori: doimiy ko‘rinadigan preview.
- O‘rta: tanlangan element sozlamalari uchun mustaqil scroll qilinadigan panel.
- Past: asboblar paneli va gorizontal/vertikal boshqariladigan timeline.
- Elementni preview’da barmoq bilan sudrash, kattalashtirish va aylantirish.
- Preview va asosiy boshqaruvlar bir vaqtda ko‘rinadi; sozlamalar ochilganda preview yo‘qolmaydi.

## 4. Amalga oshirish bosqichlari va qabul mezonlari

### UX-07-18A — Data model va project state
- [x] TypeScript turlari va schema versiyasi (`src/model/editor.ts`).
- [x] Project/scene/track/clip/element modeli, transform/style/effect/keyframe turlari.
- [x] Migratsiya: mavjud 6 ta sahnali prototip ma’lumotini yangi modelga aylantirish va legacy preview state’ga qaytarish adapteri.
- [~] LokalStorage draft saqlash va qayta yuklanganda tiklash App’ga ulandi; yakuniy build hamda brauzerda round-trip sinovi kutilmoqda.
- **Qabul:** loyiha elementlari JSON modelda saqlanadi va qayta yuklanganda o‘zgarmaydi. Hozircha build natijasi va real brauzer round-trip sinovi bilan yakuniy tasdiq berilmagan.

### UX-07-18B — Canvas element CRUD va transform
- [ ] Matn, shakl va fon elementini qo‘shish/o‘chirish/nusxalash.
- [ ] Preview’da tanlash, drag, resize, rotate.
- [ ] Layer order, hide, lock.
- [ ] X/Y/W/H/rotation inspector.
- **Qabul:** har bir o‘zgarish preview’da darhol aks etadi va project modelga yoziladi.

### UX-07-18C — Haqiqiy timeline va time engine
- [ ] Har bir track mustaqil element clip’larini ko‘rsatadi.
- [ ] Clip drag, trim, split, duration va start/end qiymatlari.
- [ ] Playhead scrub va playback sync.
- [ ] Sahna qo‘shish/o‘chirish/nusxalash/tartiblash.
- **Qabul:** elementlar turli vaqtda chiqadi/yo‘qoladi; playback va preview bir xil vaqt holatini ko‘rsatadi.

### UX-07-18D — Element inspector, rang va effektlar
- [ ] Rang palitrasi va HEX/RGB.
- [ ] Typography, fill, stroke, gradient, shadow, opacity.
- [ ] Element-level effect stack.
- [ ] Kirish/chiqish/harakat effektlari.
- [ ] Keyframe qo‘shish, o‘chirish va qiymatni tahrirlash.
- **Qabul:** bitta element effekti boshqa elementlarga ta’sir qilmaydi; playhead bo‘yicha effektlar ko‘rinadi.

### UX-07-18E — 2D/3D background library
- [ ] 2D fon kolleksiyasi.
- [ ] 3D fon preset kolleksiyasi.
- [ ] Fon qatlamlari va parametrlar paneli.
- [ ] WebGL fallback.
- **Qabul:** fonlar almashtiriladi, rang/harakat/chuqurlik boshqariladi va mobil qurilmada ishlaydi.

### UX-07-18F — Qabul sinovi
- [ ] Desktop va mobil real qurilma testi.
- [ ] Build va avtomatlashtirilgan testlar.
- [ ] Save/load va playback regression.
- [ ] TA/FM/PA/MI umumiy editor shell bilan ishlashi; TA legacy manbasi ruxsatsiz o‘zgarmasligi.
- **Qabul:** foydalanuvchi barcha asosiy tahrirlash amallarini mustaqil bajara oladi.

## 5. Texnik cheklov va ehtiyot choralari

- Birinchi bosqichda to‘liq professional NLE eksport tizimi deb da’vo qilinmaydi.
- Timeline’ning vizual ko‘rinishi bilan haqiqiy clip engine farqlanadi.
- 3D effektlar telefon unumdorligini hisobga olgan holda bosqichma-bosqich qo‘shiladi.
- Har bir bosqich kichik commit, build va test bilan tasdiqlanadi.
- Mavjud 07 preview geometriyasi foydalanuvchi ma’qullagan holatda saqlanadi; yangi editor arxitekturasi uni buzmasligi kerak.
- TA legacy kodi alohida ruxsatsiz o‘zgartirilmaydi.

**Hozirgi navbatdagi yagona ish:** UX-07-18A tekshiruvini yakunlash; keyin UX-07-18B — canvas element CRUD va transform boshqaruvi.