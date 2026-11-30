# NEX / Next.app — Yagona loyiha jurnali

**Jurnal holati:** faol boshqaruv hujjati  
**Boshlangan sana:** 2026-11-29  
**Asosiy repozitoriy:** `Parviz1999-yg/Next.app`  
**Legacy / etalon repozitoriy:** `Parviz1999-yg/NEX`

> **Bosh qoida:** loyiha bo‘yicha barcha keyingi ishlar avval shu jurnalga qarab rejalashtiriladi. Vazifa faqat kod yozilgani bilan bajarilgan hisoblanmaydi: tegishli tekshiruvdan o‘tishi va natijasi qayd etilishi shart. Har bir ish yakunida jurnal yangilanadi.

## 1. Loyihaning aniq maqsadi

NEX — Reels va qisqa vizual kontent tayyorlash uchun **bitta yaxlit, professional ijodiy muharrir**. U ikki mijoz ilovada ishlaydi:

1. **NEX Web** — brauzerda ishlaydigan to‘liq muharrir.
2. **NEX Android** — telefonda sensorli boshqaruvga moslashtirilgan alohida Android ilovasi.

Bu ikki mustaqil mahsulot emas: loyiha modeli, studiya mantiqi, dizayn tili, vaqt hisoblash qoidalari va asosiy tahrirlash xatti-harakati umumiy bo‘ladi. Android oddiy siqilgan desktop sahifa yoki WebView bo‘lib qolmaydi.

**Yakuniy natija:** foydalanuvchi TA, FM, PA yoki MI studiyasini tanlaganda, studiyaga xos mazmun bilan ishlaydi, lekin 01–07 sozlash jarayoni, yakuniy Studio muhiti, boshqaruv tugmalari, preview, sahnalar, timeline, vaqt va navigatsiya bir xil joylashuv hamda xatti-harakatga ega bo‘ladi. Ilova ixcham, tushunarli, mobilga mos va professional darajada ishonchli bo‘lishi kerak.

## 2. O‘zgarmas mahsulot qarorlari

### 2.1. Studiyalar
- **TA — Tavsiya akkaunt:** asosiy etalon. Original `NEX` repozitoriysidagi TA manba fayllari foydalanuvchining alohida ruxsatisiz o‘zgartirilmaydi.
- **FM — Foydali manba:** faol studiya.
- **PA — Postulat va aksiomlar:** faol studiya. Eski QF yo‘nalishi emas.
- **MI — Maxsus iboralar:** faol studiya.
- **QF:** eski modul, arxivda qoladi; faol studiyalar ro‘yxatiga qaytarilmaydi.

### 2.2. Umumiy interfeys
Barcha faol studiyalarda quyidagilar bir xil bo‘lishi shart:
- bosh panel, studio identifikatori va loyiha nomi;
- 01–07 bosqich navigatsiyasi, progress ko‘rinishi va bosqichlar orasida o‘tish;
- bosqich sarlavhasi, izohlar, validatsiya va oldingi/keyingi tugmalari;
- yakuniy Studio sahifasining tuzilishi;
- 9:16 preview maydoni;
- sahna tanlash, sahna ro‘yxati va timeline;
- tanlangan sahna mazmunini tahrirlash paneli;
- sahna davomiyligi va umumiy rolik vaqti;
- play, pause, resume, restart va stop boshqaruvlari;
- yozib olish (recording) rejimiga kirish, pauza va undan qaytish;
- studiyaga qaytish, bosh sahifaga qaytish va “Yangi Reels” amali;
- loading, empty, disabled, error va success holatlari.

Studiya o‘ziga xos maydonlar va kontent mantiqini beradi, lekin umumiy navigatsiya yoki tugmalar joylashuvini mustaqil o‘zgartirmaydi.

### 2.3. 01–07 bosqichlari
- Har bir studiyada yetti bosqichning joyi, raqami, navigatsiya xatti-harakati va vizual standarti bir xil.
- Bosqich ichidagi matn va forma studiya mazmuniga moslashishi mumkin.
- Masalan, PA’da qo‘lda palitra tanlash kerak bo‘lmasa, 05-bosqich olib tashlanmaydi; unda avtomatik vizual profil yoki qisqa tasdiq ko‘rsatiladi.
- 07-bosqich — umumiy Studio ish muhiti.

### 2.4. Dizayn va vizual til
- Professional, ixcham, tartibli va o‘qilishi oson.
- Gibrid yo‘nalish: realistik 3D/WebGL, 2D qatlamlar, shisha va metall materiallar.
- Asosiy vizual kayfiyat: xrom / suyuq metall / shaffof metall / glass, yorqin ko‘k aksentlar.
- Juda qorong‘i va xira ko‘rinish, pushti yoki och ko‘k ranglarning ustunligi, yashil rang asosiy palitra sifatida ishlatilmasin.
- Ortiqcha bezak, katta bo‘sh joy, bir xil takrorlanuvchi fon va bir xil animatsiya qolipidan qochish.
- Vizual effektlar aqlli tarzda turlicha bo‘lsin, lekin NEX brend identifikatsiyasi saqlansin.
- 3D qatlam 2D qatlam ostida ko‘milib qolmasin; WebGL ishlamasa, o‘qiladigan 2D fallback bo‘lsin.
- NEX outro’sida suyuq metall oqimi / yuvib ketish effekti bo‘lsin; outro barcha studiyalarda yagona umumiy standartdan foydalansin.
- Animatsiya tahrirlashni tushunarli qilishi kerak, ishni sekinlashtirmasligi kerak.

### 2.5. Vaqt, sahna va yozib olish
- Rolik 30 soniyaga majburiy qattiq bog‘lanmaydi. Davomiylik sozlanadigan, studiya va sahna qoidalari bilan tekshiriladigan bo‘lishi kerak.
- Sahna davomiyligi, umumiy vaqt, preview, timeline va playback bitta vaqt hisoblash mexanizmiga tayanadi.
- Pause/resume playhead holatini saqlaydi; restart ijroni noldan boshlaydi, loyiha mazmunini o‘chirmaydi.
- Yangi Reels joriy ishni o‘chirishdan oldin tasdiq so‘raydi.
- Recording rejimida pause va ortga qaytish boshqaruvlari aniq ko‘rinadi.
- Hozirgi ish jarayonida foydalanuvchi telefon ekranini tashqi usulda yozib oladi va musiqani tashqi ilovada qo‘shadi. Haqiqiy, sinovdan o‘tgan eksport tizimi yaratilmaguncha MP4 eksport bor deb aytilmaydi.

## 3. Studiya bo‘yicha saqlanishi kerak bo‘lgan mantiq

### TA — Tavsiya akkaunt
- Etalon sifatida o‘rganiladi, lekin original manbasi ruxsatsiz tahrirlanmaydi.
- Mavzu yo‘nalishlari: Kreativ / Ilm-fan / Texnologiya / Yumor.
- Rol/g‘oya, bayon uslubi, vizual til, palitra, animatsiya va davomiylik kabi mazmuniy sozlamalar saqlanadi.
- 1000K uslubidagi auditoriya ko‘rsatkich formati saqlanadi.
- Boshqa studiyalar TA’ning manba kodini ko‘chirib o‘zgartirmaydi; umumiy komponentlardan foydalanadi.

### FM — Foydali manba
- Manba turlari: Sayt / YouTube / Telegram / Kitob.
- Havola kiritish majburiy bo‘lmasin.
- “Qayerdan, nima deb qidirish” yo‘riq maydoni muhim va saqlanishi shart.
- NEX outro standarti va yuqori o‘ngdagi kichik miltillovchi NEX belgisi saqlansin.
- Fonlarda 01–05 kabi keraksiz raqamli bezaklar bo‘lmasin.

### PA — Postulat va aksiomlar
- Falsafiy tamoyillar va ilmiy aksiomlarni ifodalashga xizmat qiladi.
- QF’ning eski “fakt tekshiruvi” yo‘nalishi qayta tiklanmasin.
- Keraksiz ilmiy yo‘nalish tanlovi faqat real mazmuniy foydasi bo‘lsa qoldiriladi.
- Qo‘lda palitra tanlash bo‘lmasin; avtomatik vizual profil ishlatiladi.
- Bir nechta suyuq metall tuslari, nisbatan kamroq yorqin 3D va aniq ko‘rinadigan qatlamlar qo‘llanadi.
- Eski PA’dagi tushuncha/tasnif, bilim sohasi, qo‘llanish doirasi va cheklovlar kabi mazmuniy mantiq yo‘qolmasin.

### MI — Maxsus iboralar
- Iboraning muallifi, manbasi, ma’nosi va konteksti saqlansin.
- Muallif haqida ma’lumot berish uchun alohida mazmuniy imkoniyat bo‘lsin.
- Vizual yo‘nalish gibrid, animatsiya boshqaruvi aqlli avtomatik bo‘lsin.
- Iboraga tegishli mualliflik/manba aniqligi ehtiyotkorlik bilan ko‘rsatiladi.
- Sahna soni va 01–07 sozlash bosqichlari bir-biridan alohida tushunchalar.

## 4. Texnik arxitektura yo‘nalishi

- Web: React + TypeScript asosidagi muharrir.
- Android: React Native asosidagi alohida sensorli ilova.
- Umumiy qatlam: loyiha sxemasi, studiya ta’riflari, dizayn tokenlari, validatsiya, vaqt mexanizmi va render shartnomalari.
- Backend va bulutli saqlash mahalliy muharrir jarayoni barqarorlashgandan keyin.
- Studiyalar mustaqil plugin/definition sifatida ishlaydi; umumiy shell navigatsiya va interfeysni boshqaradi.
- Loyihada studioId, schemaVersion, sahnalar, davomiylik, vizual sozlamalar va outro sozlamalari kabi ma’lumotlar aniq modelga ega bo‘ladi.
- Har bir o‘zgarish kichik, tekshiriladigan commitlarda bajariladi.
- Legacy HTML sahifalarini butunligicha yangi ilovaga ko‘chirib qo‘yish mumkin emas.

## 5. Jurnal yuritish tartibi

Holat belgilarining ma’nosi:
- [x] **Bajarildi** — kod/hujjat mavjud va tegishli tekshiruvdan o‘tgan.
- [~] **Qisman** — prototip yoki hujjat bor, lekin yakuniy mezon bajarilmagan.
- [ ] **Bajarilmagan** — hali bajarilmagan.
- [!] **To‘siq / xato** — ishni davom ettirishdan oldin muammo hal qilinishi kerak.

Har bir vazifa uchun:
1. vazifa ID va aniq natija;
2. tegishli fayllar yoki modul;
3. bajarilgan o‘zgarish;
4. tekshiruv usuli va natijasi;
5. keyingi vazifa qayd etiladi.

“Bajarildi” belgisi faqat real tekshiruvdan keyin qo‘yiladi. Faqat kod yozish, commit qilish yoki reja tuzish yakuniy bajarilish hisoblanmaydi.

## 6. Bajarilgan ishlar reyestri

### 2026-11-29 — Arxitektura va audit
- [x] **DONE-01** — `NEX` va `Next.app` repozitoriylari vazifasi ajratildi. Yangi mahsulot Next.app’da ishlab chiqiladi; NEX legacy/etalon manba bo‘lib qoladi.
- [x] **DONE-02** — TA/FM/PA/MI manba tuzilmalari tekshirilib, frontend farqlari hujjatlashtirildi.
- [x] **DONE-03** — TA himoyalangan etalon ekanligi, QF arxivda qolishi belgilandi.
- [x] **DONE-04** — Web + Android yagona mahsulot arxitekturasi yozildi.
- [x] **DONE-05** — 01–07 bosqichlari va umumiy Studio muhiti uchun UX shartnomasi yozildi.
- [x] **DONE-06** — Amalga oshirish yo‘l xaritasi tuzildi.

### 2026-11-30 — GitHub Pages preview deploy
- [x] **PAGES-01** — `vite.config.ts` ichida `base: "/Next.app/"` sozlandi.
- [x] **PAGES-02** — `.github/workflows/deploy.yml` qo‘shildi; main push va manual dispatch uchun Pages deploy pipeline yaratildi.
- [x] **PAGES-03** — Build run `46361290530` muvaffaqiyatli tugadi.
- [x] **PAGES-04** — Deploy run `46361290524` muvaffaqiyatli tugadi; barcha deployment bosqichlari success.
- [!] **P0-04** — Hosting deploy qilingan, lekin real brauzer/mobile viewport/console sinovi hali ochiq.

### 2026-11-30 — 07 Studio Canva-uslubidagi editor qayta tuzilishi
- [x] **UX-07-05** — Foydalanuvchi oldingi joylashuvni qabul qilmadi; talab Canva video muharririga o‘xshash to‘liq montaj ish maydoni sifatida aniqlashtirildi.
- [~] **UX-07-06** — Desktop editor uch ustunli tuzilishga o‘tkazildi: chapda sahna navigatori, markazda doimiy 9:16 preview va playback, o‘ngda tanlangan sahna xususiyatlari.
- [~] **UX-07-07** — Pastki panel “VIDEO TIMELINE” sifatida ajratildi; sahna kartalari va umumiy playhead range boshqaruvi qo‘shildi. Vaqtni surish playback’ni to‘xtatib, tanlangan vaqtga o‘tadi.
- [~] **UX-07-08** — Sahna davomiyligi boshqaruvidagi 30 soniyalik sun’iy yuqori chegara olib tashlandi; yuqori chegara 600 soniyaga kengaytirildi.
- [~] **UX-07-09** — O‘zgarishlar: [App.tsx](https://github.com/Parviz1999-yg/Next.app/commit/c632c99b84879f088d3d3da83b307941d40533f5), [styles.css](https://github.com/Parviz1999-yg/Next.app/commit/fa465389425acb5dfefd2b6611dd7cf497ef8461).
- [ ] **UX-07-10** — CI build, Pages deploy va foydalanuvchining telefon/desktop ko‘rigidan o‘tkazish. Canva-uslubidagi joylashuv hozircha vizual qabul sinovidan o‘tmagan.

### 2026-11-30 — 07 Studio jonli preview UX tuzatishi
- [x] **UX-07-01** — Foydalanuvchi sinovda 07-sahifada boshqaruvlar va vizual preview bir joyda emasligi, vaqt/sahna tahririda asosiy sahna ko‘rinmay qolishi haqida xabar berdi.
- [~] **UX-07-02** — Preview sarlavhasiga tanlangan sahna nomi va davomiyligi chiqarildi; boshqaruv ikonkalari preview playback paneliga ko‘chirildi. Kod commitlari: [App.tsx](https://github.com/Parviz1999-yg/Next.app/commit/092d11bcfa019825bcbf8fd8632ef0c45c1e29c8), [styles.css](https://github.com/Parviz1999-yg/Next.app/commit/92a9a394d29ad1b214c8f3fe8bab5605f05e77a7).
- [~] **UX-07-03** — Mobil ko‘rinishda preview + playback paneli sticky ish maydoni qilindi; sahna sozlamalari pastda qoladi, tahrir vaqtida vizual preview ekranda saqlanadi.
- [ ] **UX-07-04** — GitHub Actions build/deploy natijasi va telefonda real ko‘rinish qayta tekshirilishi kerak. Kod o‘zgarishi hozircha foydalanuvchi qurilmasida tasdiqlanmagan.

### 2026-11-30 — P0-04 muhit auditi
- [x] **AUDIT-01** — Repository va CI workflow tekshirildi: hozircha build bor, lekin avtomatik preview deploy yo‘q.
- [x] **AUDIT-02** — Interaktiv brauzer avtomatlashtirish vositasi ushbu ish muhitida mavjud emasligi aniqlandi.
- [!] **P0-04** — Real brauzer sinovi hali bajarilmadi. Deploy/preview URL va brauzerda tekshirish imkoniyati kerak. Bu vazifa bajarildi deb hisoblanmaydi.

### 2026-11-29 — Birinchi frontend prototipi
- [~] **PROTO-01** — Next.app’da React 18 + TypeScript + Vite asosidagi birinchi frontend prototipi yaratildi.
- [~] **PROTO-02** — TA/FM/PA/MI tanlash va umumiy 01–07 navigatsiya prototipda qo‘shildi.
- [~] **PROTO-03** — 07 Studio uchun 9:16 preview, sahnalar, matn tahriri, timeline, davomiylik boshqaruvi, play/pause/stop qo‘shildi.
- [~] **PROTO-04** — Desktop va mobil ekranlar uchun boshlang‘ich responsive CSS yozildi.
- [x] **DONE-07** — CI build workflow qo‘shildi.
- [x] **FIX-01** — CI logidan aniq sabab topildi: `src/App.tsx` ichida foydalanilmagan `X` importi va `showStudioMenu` / `setShowStudioMenu` state deklaratsiyalari TypeScript `noUnusedLocals` tekshiruvida build’ni to‘xtatgan.
- [x] **FIX-02** — Ushbu uchta foydalanilmagan deklaratsiya olib tashlandi. Commit: `e72631835a7f4a3292a934f2973893ee3f572afe`.
- [x] **FIX-03** — Tuzatishdan keyingi GitHub Actions run muvaffaqiyatli yakunlandi: [46289976747](https://github.com/Parviz1999-yg/Next.app/actions/runs/46289976747). `Install dependencies` va `Build web editor` bosqichlari SUCCESS.

**Muhim aniqlik:** prototipdagi 01–07 formalar hozircha umumiy namuna/placeholder. Studiya ma’lumotlari, haqiqiy generatorlar, barcha original mantiq va yakuniy vizual standart hali to‘liq ulangan emas. Android ilovasi hali yaratilmagan. Qurilmada real sinov va production eksport bajarilmagan.

## 7. Umumiy ish rejasi — ustuvorlik bo‘yicha

### 0-bosqich — Prototipni tekshiriladigan holatga keltirish
- [x] **P0-01** — GitHub Actions build xatosining to‘liq logi olindi; TypeScript unused declarations xatosi aniqlandi.
- [x] **P0-02** — Foydalanilmagan `X` importi va `showStudioMenu` state deklaratsiyalari olib tashlandi. Dependency o‘rnatish bosqichi xatosiz o‘tdi.
- [x] **P0-03** — CI build qayta ishga tushirildi va muvaffaqiyatli yakunlandi: [Run 46289976747](https://github.com/Parviz1999-yg/Next.app/actions/runs/46289976747).
- [ ] **P0-04** — Web ilovani real brauzerda ochib, asosiy sahifalar va konsol xatolarini tekshirish.

### 1-bosqich — Yagona Design System va Editor Shell
- [ ] **UI-01** — Rang, tipografika, spacing, radius, o‘lcham va animatsiya tokenlarini yagona tizimga keltirish.
- [ ] **UI-02** — Header, studio selector, loyiha nomi va saqlash holatini umumiy komponentga ajratish.
- [ ] **UI-03** — 01–07 navigatsiya va bosqich konteynerlarini umumiy komponentga aylantirish.
- [ ] **UI-04** — Oldingi/keyingi, orqaga qaytish, pauza va “Yangi Reels” tugmalarining joylashuvi va holatlarini standartlashtirish.
- [ ] **UI-05** — Barcha studiyalarda bir xil yakuniy Studio layout yaratish.
- [ ] **UI-06** — Mobil, planshet va desktop ko‘rinishlarini real ekranlarda tekshirish.

### 2-bosqich — Umumiy Studio ish muhiti
- [ ] **ST-01** — 9:16 preview’ni umumiy render host sifatida tashkil qilish.
- [ ] **ST-02** — Sahnalar ro‘yxati, tanlangan sahna va inspector o‘zaro bog‘lanishini yakunlash.
- [ ] **ST-03** — Timeline va yagona playhead/time engine yaratish.
- [ ] **ST-04** — Play/pause/resume/restart/stop holatlarini bir xil ishlatish.
- [ ] **ST-05** — Davomiylikni 30 soniyaga qattiq bog‘lamasdan, sozlanadigan va validatsiyalangan qilish.
- [ ] **ST-06** — Recording rejimida pause, resume va ortga qaytishni TA darajasidagi aniq boshqaruvga keltirish.
- [ ] **ST-07** — Outro’ni yagona vaqt modeliga qo‘shish; suyuq metall oqimi effektini barcha studiyalarda bir xil standartda ishlatish.
- [ ] **ST-08** — “Yangi Reels” tasdig‘i va joriy loyiha ma’lumotini himoya qilish.
- [ ] **ST-09** — Loading, error, empty, WebGL fallback va reduced-motion holatlarini qo‘shish.

### 3-bosqich — Studiya mantiqlarini ulash
- [ ] **MOD-01** — FM maydonlari va qidiruv yo‘riqlarini umumiy 01–07 tizimiga to‘liq ulash.
- [ ] **MOD-02** — PA mazmuniy tasnifi, bilim sohasi, doira/cheklov va avtomatik vizual profilni ulash.
- [ ] **MOD-03** — MI ibora, muallif, manba, ma’no va kontekst mantiqlarini ulash.
- [ ] **MOD-04** — TA’ni faqat alohida ruxsat berilgandan keyin migratsiya qilish; hozircha etalon sifatida ishlatish.
- [ ] **MOD-05** — Har bir studiya uchun validatsiya, script builder, scene model va renderer contract yaratish.
- [ ] **MOD-06** — Har bir studiya bo‘yicha regression testlar yozish; bir studiya o‘zgarishi boshqasini buzmasligini tekshirish.

### 4-bosqich — Vizual sifat va foydalanish qulayligi
- [ ] **VIS-01** — Xrom/suyuq metall/gibrid vizual tizimni barcha studiyalarda bir xil sifatda joriy qilish.
- [ ] **VIS-02** — Har safar bir xil bo‘lib qolmaydigan, ammo brendga mos aqlli vizual variantlarni ishlab chiqish.
- [ ] **VIS-03** — 3D qatlam, 2D qatlam va WebGL fallback’ni tekshirish.
- [ ] **VIS-04** — NEX intro/outro va kichik brend belgisi animatsiyalarini yagona standartga keltirish.
- [ ] **VIS-05** — Telefon ekranida tugmalar, matnlar, preview va timeline kesilmasligini tekshirish.
- [ ] **VIS-06** — Klaviatura, sensorli boshqaruv, kontrast va reduced-motion tekshiruvlari.

### 5-bosqich — Web mahsulotini yakunlash
- [ ] **WEB-01** — Web muharrirning barcha studiya oqimlarini to‘liq ishlatish.
- [ ] **WEB-02** — Lokal draft saqlash va sahifa yangilanganda tiklash.
- [ ] **WEB-03** — Brauzerlararo va responsive sinov.
- [ ] **WEB-04** — Ishlab chiqarish build’i va deploy.
- [ ] **WEB-05** — Yakuniy qabul sinovi va hujjatlarni yangilash.

### 6-bosqich — Android ilovasi
- [ ] **AND-01** — React Native Android loyihasini yaratish.
- [ ] **AND-02** — Umumiy loyiha sxemasi, studio definitions va dizayn tokenlarini ulash.
- [ ] **AND-03** — Mobil navigatsiya, 9:16 preview, scene strip va bottom-sheet inspector.
- [ ] **AND-04** — Android back, safe area, ekran o‘lchami va sensorli boshqaruv.
- [ ] **AND-05** — WebGL/render fallback va unumdorlik sinovi.
- [ ] **AND-06** — Haqiqiy Android qurilmada recording/pause/resume sinovi.
- [ ] **AND-07** — Android release build va yakuniy qabul sinovi.

### 7-bosqich — Saqlash va sinxronlash
- [ ] **SYNC-01** — Versiyalangan umumiy project schema’ni yakunlash.
- [ ] **SYNC-02** — Lokal saqlash interfeysini barqarorlashtirish.
- [ ] **SYNC-03** — Faqat lokal muharrir barqaror bo‘lgach, autentifikatsiya va backend API.
- [ ] **SYNC-04** — Cloud save/load, konfliktlarni boshqarish va Web–Android sinxronlash.

### Yakuniy qabul mezonlari
- [ ] TA/FM/PA/MI bir xil 01–07 frontend va bir xil 07 Studio layout’dan foydalanadi.
- [ ] Har bir studiyada o‘ziga xos mazmun va generator mantiqi saqlangan.
- [ ] Bitta studiyadagi o‘zgarish boshqasini buzmaydi.
- [ ] Preview, timeline va vaqt ko‘rsatkichlari doimo mos.
- [ ] Pause/resume playhead’ni saqlaydi; restart loyiha mazmunini o‘chirmaydi.
- [ ] 30 soniyalik majburiy cheklov yo‘q; vaqt sozlamalari ishlaydi.
- [ ] Outro barcha studiyalarda bir xil umumiy mexanizm orqali ishlaydi.
- [ ] Web ilova build va runtime sinovlaridan o‘tgan.
- [ ] Android alohida ilova sifatida real qurilmada sinovdan o‘tgan.
- [ ] TA manbasi ruxsatsiz o‘zgartirilmagan.
- [ ] MP4 eksport mavjud deb faqat haqiqiy pipeline tekshirilgandan keyin e’lon qilinadi.

## 8. Hozirgi navbatdagi yagona ish

**UX-07-10 — Canva-uslubidagi 07 Studio layout’ni build va qurilmada tekshirish.**

Holat: [~] Uch ustunli editor, timeline playhead va vaqt tahriri qo‘shildi; build/deploy va foydalanuvchi qurilmasidagi qabul sinovi kutilmoqda.

2026-11-30 tekshiruvi:
- [x] Repository tarkibi va `package.json` tekshirildi: loyiha Vite asosidagi React/TypeScript web ilova.
- [x] Vite base path `/Next.app/` qilib sozlandi.
- [x] GitHub Pages deployment workflow yaratildi: `.github/workflows/deploy.yml`.
- [x] GitHub Actions build muvaffaqiyatli: [Build run 46361290530](https://github.com/Parviz1999-yg/Next.app/actions/runs/46361290530).
- [x] GitHub Pages deployment muvaffaqiyatli: [Deploy run 46361290524](https://github.com/Parviz1999-yg/Next.app/actions/runs/46361290524). Deploy job ichidagi build, Pages configure, artifact upload va deploy bosqichlari success.
- [x] Kutilayotgan public Pages manzili: https://parviz1999-yg.github.io/Next.app/
- [!] Ushbu ish muhitida interaktiv brauzer/Playwright/Computer Use vositasi aniqlanmadi. Shu sababli sahifaning vizual ko‘rinishi, browser console, network va mobil viewport sinovi hali bajarilmadi. Web sahifani tashqi ko‘rish vositasi orqali ochish ham muvaffaqiyatli bo‘lmadi; foydalanuvchi qurilmasida tekshirish zarur.

P0-04’ni yakunlash uchun:
1. Foydalanuvchi yuqoridagi Pages URL’ni telefon yoki kompyuter brauzerida ochadi.
2. Sahifa ochilsa, TA/FM/PA/MI tanlash, 01–07 navigatsiya, 07 Studio, preview, sahna tanlash, timeline va playback tekshiriladi.
3. Telefon ekranida layout, tugmalar va timeline kesilmasligi tekshiriladi.
4. Brauzerda xato ko‘rinsa, skrinshot yoki xato matni yuboriladi; console tekshiruvi imkon bo‘lsa alohida bajariladi.
5. Faqat real tekshiruv natijalari hujjatlashtirilgandan keyin P0-04 yakunlanadi.

Keyingi yagona ish: yangi build/deploy natijasini tekshirish, so‘ng desktop va telefonda chap sahna paneli, markaziy preview, o‘ng inspector va pastki timeline ishlashini tasdiqlash.


### UX-07-11 — Mobil 07 Studio moslashuvi (2026-11-30)
- [x] Desktop uch ustunli Canva-uslubidagi ish maydoni saqlandi; mobil uchun alohida responsive tartib qo‘shildi.
- [x] Telefon ekranida preview endi sticky panel sifatida sahnani siqmaydi; 9:16 preview markazda va o‘lchami ekran kengligiga mos.
- [x] Timeline preview’dan keyin joylashadi; sahna kartalari gorizontal scroll va touch-snap bilan tanlanadi.
- [x] Play/pause, stop, yordamchi preview tugmalari va playhead uchun sensorli bosish maydoni kattalashtirildi.
- [x] Inspector mobil ekranda ixcham ikki ustunli, juda tor ekranlarda bir ustunli ko‘rinishga o‘tadi.
- [x] Mobil CSS commit: [3fc2730](https://github.com/Parviz1999-yg/Next.app/commit/3fc27309afc2768ed0061e9fce994e785d5bacd9).
- [!] Mobil real qurilma sinovi hali bajarilmadi; build va Pages deploy natijasi tekshirilishi kerak.

**Keyingi yagona ish:** UX-07-12 — mobil responsive o‘zgarishlar build/deploy natijasini tekshirish va telefonda qabul sinovi.


### UX-07-12 — Mobil video-editor UX qayta loyihalandi (2026-11-30)
- [x] Oldingi responsive yechim foydalanuvchi talabiga javob bermagani qayd etildi; mobilni desktop’ning kichraytirilgan ko‘rinishi sifatida davom ettirish bekor qilindi.
- [x] Mobil 07-Studio uchun alohida montaj kompozitsiyasi yaratildi: ixcham preview, playback boshqaruvi, pastki ko‘p qatlamli timeline, sensorli asboblar paneli.
- [x] Timeline’da VIDEO, MATN va EFFEKT qatlamlari, sahna kliplari va playhead ko‘rsatiladi; klip tanlash sahnaga o‘tadi.
- [x] Pastki asboblar: Sahna, Matn, Effekt, Vaqt va Qo‘shish. Tanlangan asbobga mos inspector maydoni ochiladi.
- [x] Matn tavsifi o‘zgartirilganda preview mazmuni yangilanadi; sahna davomiyligi +/- orqali boshqariladi; animatsiya profili tanlanadi.
- [x] React interfeys commitlari: [a9e348b](https://github.com/Parviz1999-yg/Next.app/commit/a9e348b4da18a5a5243e1c3c0c92d245f2cfd848), [1726b1f](https://github.com/Parviz1999-yg/Next.app/commit/1726b1f24bd37dfe82203a4a863ad2fe27a3b6c4).
- [x] Mobil montaj CSS commit: [3f201ee](https://github.com/Parviz1999-yg/Next.app/commit/3f201ee555c8f8520a927bbfc0e4db90c18565d5).
- [!] Timeline qatlamlari hozircha sahna bloklari asosidagi UI prototipi; alohida mustaqil audio/video track media pipeline mavjud deb hisoblanmaydi.
- [!] Build/deploy va haqiqiy telefondagi qabul sinovi hali kutilmoqda.

**Keyingi yagona ish:** UX-07-13 — yangi mobil muharrir build’ini tekshirish, xatolarni tuzatish va deploy holatini tasdiqlash.

## 9. Har bir keyingi suhbat uchun ish protokoli

1. Avval ushbu jurnalning oxirgi holati o‘qiladi.
2. Faqat **Hozirgi navbatdagi yagona ish** bajariladi; bog‘liq kichik tekshiruvlar shu vazifa doirasida bo‘lishi mumkin.
3. Ish boshlanishidan oldin tegishli fayllar va mavjud holat tekshiriladi.
4. O‘zgarishlar kichik commitlarda amalga oshiriladi.
5. Build/test yoki real vizual tekshiruv bajariladi.
6. Natija, commit, xato yoki cheklov jurnalga yoziladi.
7. Keyingi yagona ish belgilanadi.
8. Foydalanuvchiga nima bajarilgani, nima bajarilmagani va keyingi qadam aniq aytiladi.

**Bu jurnal — loyiha bo‘yicha yagona amaldagi reja va bajarilgan ishlar reyestri.** Boshqa eski reja bilan ziddiyat bo‘lsa, foydalanuvchining eng so‘nggi qarori va ushbu jurnalning yangilangan yozuvi ustuvor.


### UX-07-14 — Mobil 07 Studio preview oynasini mahkamlash (2026-11-30)
- [x] Preview ustidagi ortiqcha boshqaruv tugmalari (undo/redo, settings, zoom) mobil ko‘rinishdan olib tashlandi; LIVE PREVIEW yorlig‘i ham yashirildi.
- [x] Preview yuqori paneli ixchamlashtirildi: faqat joriy sahna nomi va 9:16/davomiylik belgisi qoladi.
- [x] Mobil layout’da editor-body tarkibi flex oqimiga chiqarildi; preview sahifada sticky qatlam sifatida joyida qoladi.
- [x] Preview balandligi kamaytirildi; playback boshqaruvi ixchamlashtirildi.
- [x] Pastki Sahna/Matn/Effekt/Vaqt tugmalari sticky holatda; bosilganda mos inspector sozlamalari uning yuqorisida ko‘rinadi.
- [!] Build va deploy ushbu o‘zgarishlardan keyin tekshiriladi; haqiqiy telefon ekranida yakuniy qabul sinovi hali bajarilmagan.

**Keyingi yagona ish:** UX-07-15 — build/deploy natijasini tekshirish va foydalanuvchi telefonida sticky preview hamda tool panelni qabul qilish.


### UX-07-15 — Preview’ni haqiqiy fixed panelga ajratish (2026-11-30)
- [x] Mobil 07 Studio yuqori toolbar yashirildi; ortiqcha “STUDIO ISH MAYDONI” va sahna soni qatori olib tashlandi.
- [x] Preview ustidagi “JONLI SAHNA” va 9:16/davomiylik qatori mobil ko‘rinishda yashirildi.
- [x] Preview `position: fixed` orqali sahifa oqimidan ajratildi: telefon sahifasi aylantirilganda preview yuqorida qoladi.
- [x] Preview balandligi va playback boshqaruvi qisqartirildi; faqat asosiy play/stop va vaqt ko‘rsatkichi qoldi.
- [x] Timeline preview paneli egallagan joydan keyin boshlanadi; sozlamalar mustaqil scroll qilinadi.
- [x] Pastki asboblar paneli viewport pastiga fixed qilindi.
- [!] Build/deploy va haqiqiy telefonda tekshiruv kutilmoqda.

**Keyingi yagona ish:** UX-07-16 — build/deploy natijasini tekshirish; telefonda preview fixed holatini va sozlamalar scroll’ini tasdiqlash.


### UX-07-16 — Mobil 07 Studio: preview va sozlamalarni bir vaqtda ko‘rsatish (2026-11-30)
- [x] 07 bosqichida mobil ekrandan ortiqcha breadcrumb, studiya sarlavhasi, tavsif, nusxa olish tugmasi va 01–07 navigatsiya yashiriladi.
- [x] Preview telefon viewport’iga qat’iy fixed qilinadi; sahifa yoki sozlamalar aylantirilganda preview joyidan siljimaydi.
- [x] Pastki asboblar paneli viewport pastiga fixed qilinadi.
- [x] Asbob tanlanganda sozlamalar sahifa oxirida qolmaydi: preview osti va pastki asboblar orasida alohida fixed panel sifatida ochiladi.
- [x] Sozlamalar paneli o‘z ichida scroll qiladi; preview va pastki asboblar paneli joyida qoladi.
- [x] Bir xil asbob tugmasini qayta bosish yoki yopish tugmasi panelni yopadi; yangi asbob tanlash tegishli sozlamani ochadi.
- [x] Mobil preview panelidan keraksiz sahna yorlig‘i va yordamchi tugmalar chiqariladi.
- [!] Build va haqiqiy qurilma sinovi natijasi tasdiqlanmaguncha vazifa qabul qilingan hisoblanmaydi.

**Keyingi yagona ish:** UX-07-17 — build xatolarini tuzatish, deploy’ni tasdiqlash va telefon ekranida panel geometriyasini tekshirish.


**UX-07-16 tekshiruv qaydi:**
- [x] Dastlabki build `46365214981` `MoreHorizontal` ishlatilmagan import sabab muvaffaqiyatsiz bo‘ldi.
- [x] Import olib tashlandi: [commit e0613ad](https://github.com/Parviz1999-yg/Next.app/commit/e0613ad2d8620a81cbe10cc941866bf1f266ae90).
- [!] Tuzatilgan build `46365272362` va deploy `46365272370` natijasi hali kutilmoqda.


### UX-07-17 — Mobil 07 Studio preview biroz kattalashtirildi (2026-11-30)
- [x] Foydalanuvchi avvalgi joylashuvni ma’qulladi va faqat preview oynasini biroz kattalashtirishni so‘radi; boshqa elementlar o‘zgartirilmadi.
- [x] 9:16 preview balandligi 152 px dan 166 px ga oshirildi.
- [x] Preview uchun ajratilgan fixed panel 214 px dan 228 px ga oshirildi; timeline va sozlamalar paneli boshlanish koordinatalari mos ravishda 228 px va 286 px ga surildi.
- [x] O‘zgarish CSS bilan cheklangan: [commit 1718827](https://github.com/Parviz1999-yg/Next.app/commit/1718827bd6618c532d7e8b6b0df7ed23ae551a8e).
- [!] Build/deploy va real telefondagi ko‘rinish tekshiruvi hali tasdiqlanishi kerak.

**Keyingi yagona ish:** UX-07-18 — 07 Studio’ning to‘liq element-tahrirlash talablarini kod auditi va texnik arxitektura bilan moslashtirish. Foydalanuvchi qabul qilmaguncha 07 yakunlangan hisoblanmaydi.


### UX-07-18 — 07 Studio to‘liq element-tahrirlash talablari (2026-11-30)
Foydalanuvchining yangi majburiy talablari. Bular oddiy UI bezagi emas, muharrirning asosiy funksional imkoniyatlari sifatida qabul qilinadi.

**A. Bloklar va qatlamlar**
- [ ] Istalgan turdagi element/blokni qo‘shish va o‘chirish.
- [ ] Blokni tanlash, nusxalash, ko‘chirish, tartibini/qatlam chuqurligini o‘zgartirish.
- [ ] Har bir blok uchun mustaqil xususiyatlar paneli.
- [ ] Bloklar timeline’da alohida qatlam/track yoki klip sifatida boshqarilishi.

**B. Vaqt va sahnalar**
- [ ] Rolikning umumiy davomiyligini erkin belgilash; sun’iy 30 soniyalik limit bo‘lmasligi.
- [ ] Sahna qo‘shish, o‘chirish, nusxalash, qayta tartiblash va davomiyligini o‘zgartirish.
- [ ] Har bir elementning timeline’dagi boshlanishi, tugashi, davomiyligi va chiqish/yo‘qolish vaqtini mustaqil belgilash.
- [ ] Element va sahnalarni timeline bo‘ylab kerakli vaqt nuqtasiga sudrab ko‘chirish; aniq vaqt qiymatini ham kiritish.
- [ ] Playhead, preview va barcha elementlarning vaqt holati yagona time engine bilan sinxron bo‘lishi.

**C. Erkin joylashtirish va transformatsiya**
- [ ] Matn va boshqa elementlarni preview ichida barmoq/sichqoncha bilan erkin sudrab joylashtirish.
- [ ] X/Y koordinata, kenglik/balandlik, masshtab, aylanish, tekislash va qatlam tartibini sozlash.
- [ ] Element joylashuvi preview o‘lchami o‘zgarganda ham 9:16 kompozitsiya koordinatalarida to‘g‘ri saqlanishi.

**D. Har bir element uchun mustaqil effektlar**
- [ ] Har bir elementning o‘z effektlar ro‘yxati (effect stack) bo‘lishi.
- [ ] Kirish, chiqish, davomiy harakat, opacity, transform, blur/soya/yorug‘lik kabi effektlarni mustaqil sozlash.
- [ ] Effektning turi, kuchi, boshlanishi, davomiyligi va parametrlarini o‘zgartirish.
- [ ] Bitta elementga berilgan effekt boshqa elementlarga avtomatik ta’sir qilmasligi.
- [ ] Vaqt bo‘yicha o‘zgaradigan parametrlar uchun keyframe/animatsiya nuqtalarini qo‘llab-quvvatlash.

**E. Fon va vizual kolleksiyalar**
- [ ] 2D fonlar kolleksiyasini tanlash va sozlash.
- [ ] 3D fonlar kolleksiyasini tanlash va sozlash.
- [ ] Fonning turi, rangi, harakati, chuqurligi, intensivligi va qatlamlarini boshqarish.
- [ ] 2D va 3D qatlamlarni birgalikda ishlatish; 3D qatlam 2D ostida yo‘qolib qolmasligi.
- [ ] WebGL/3D ishlamagan qurilmada mazmunli 2D fallback bo‘lishi.

**F. Rang va ko‘rinish**
- [ ] Matn, fon va har bir vizual element uchun mustaqil rang tanlash.
- [ ] Rang palitrasi bilan birga maxsus HEX/RGB rang kiritish.
- [ ] Gradient, kontur, soya va shaffoflik kabi ko‘rinish parametrlarini element darajasida boshqarish.

**Qabul mezoni:** yuqoridagi bandlar ishlaydigan real tahrirlash modeli bilan bajarilmaguncha, 07 Studio faqat prototip hisoblanadi. Faqat tugma yoki panelni ko‘rsatish funksiyaning bajarilgani emas. Preview’da o‘zgarish darhol aks etishi, loyiha saqlanganda sozlamalar yo‘qolmasligi va timeline/playback bilan mos ishlashi shart.

**Amalga oshirish tartibi (hali bajarilmagan):**
1. [ ] Joriy `src/App.tsx`, `src/styles.css` va loyiha tuzilmasini audit qilib, mavjud UI state bilan haqiqiy element modeli orasidagi farqni aniqlash.
2. [ ] Versiyalangan editor data modelini belgilash: Project → Scenes → Tracks/Layers → Elements → Transform/Style → Effects → Keyframes.
3. [ ] Canvas selection/manipulation va element CRUD’ni yaratish.
4. [ ] Ko‘p qatlamli timeline va yagona time engine’ni yaratish.
5. [ ] Element-level inspector, rang va effekt stack’ni ulash.
6. [ ] 2D/3D background library va fallback’ni ulash.
7. [ ] Build, avtomatlashtirilgan testlar va real telefonda qabul sinovini o‘tkazish.

**Holat:** [ ] Talablar qayd etildi; audit va implementatsiya boshlanmagan. Oldingi preview o‘lchami o‘zgarishi bu talablarni bajargan deb hisoblanmaydi.

**Keyingi yagona ish:** UX-07-18 / 1-qadam — mavjud kodni audit qilish va haqiqiy element-tahrirlash arxitekturasini aniq belgilash. Hozircha yangi UI tugmalarini qo‘shib, funksional imkoniyat bor deb ko‘rsatmaslik.


### UX-07-18 audit — mavjud muharrir va arxitektura (2026-11-30)
- [x] `src/App.tsx`, `src/styles.css`, `package.json` va `src/` tuzilmasi ko‘rib chiqildi.
- [x] Mavjud Scene modeli faqat id/title/subtitle/duration ekanligi aniqlandi.
- [x] Preview matni mustaqil elementlar sifatida saqlanmasligi; canvas selection/drag/resize/rotate yo‘qligi qayd etildi.
- [x] VIDEO/MATN/EFFEKT timeline yo‘laklari haqiqiy mustaqil track emas, sahna ro‘yxatidan hosil bo‘lgan UI maketi ekani aniqlandi.
- [x] Element-level effect stack, keyframe, rang/style inspector, 2D/3D background library va real project persistence hali mavjud emasligi qayd etildi.
- [x] Undo/redo va saqlash UI elementlari haqiqiy history/persistence bilan bog‘lanmaganligi qayd etildi.
- [x] Batafsil arxitektura va bosqichma-bosqich qabul mezonlari `docs/07-editor-architecture.md` faylida yozildi: [arxitektura hujjati](https://github.com/Parviz1999-yg/Next.app/blob/main/docs/07-editor-architecture.md).
- [x] Arxitektura hujjati commit: [34ec1bb](https://github.com/Parviz1999-yg/Next.app/commit/34ec1bb52cddb35554070ff84e2cfe2e18199e3d).
- [!] Hozircha faqat audit va arxitektura hujjati bajarildi; kodga element-tahrirlash funksiyalari qo‘shilmadi.
- [ ] UX-07-18A — TypeScript project schema, Scene/Track/Clip/Element turlari va eski prototipdan migratsiya.

**Keyingi yagona ish:** UX-07-18A — data model va project state’ni kodda yaratish.

### UX-07-18A — Versiyalangan editor modeli va draft persistence (2026-11-30)
- [x] `src/model/editor.ts` yaratildi: Project, Scene, Track, Clip, Element, Transform, Style, Effect va Keyframe TypeScript turlari.
- [x] `schemaVersion: 1`, 9:16 canvas o‘lchami, FPS va millisekund asosidagi vaqt modeli kiritildi.
- [x] Mavjud 6 sahnali prototipni Background + Text track/clip/element modeliga aylantiruvchi migratsiya funksiyasi yozildi.
- [x] Yangi modeldan eski preview state’ga qaytish adapteri qo‘shildi; shu sababli joriy preview geometriyasi va UI joylashuvi o‘zgartirilmadi.
- [x] App ishga tushganda saqlangan project draft’ni tiklaydi; sahna, loyiha nomi, studiya yoki animatsiya profili o‘zgarganda versiyalangan JSON modelni browser localStorage’ga avtomatik yozadi.
- [x] Saqlash holati endi muvaffaqiyatli localStorage yozuvidan keyin “Loyiha qurilmada saqlandi” deb ko‘rsatiladi; xatolik bo‘lsa alohida xabar beradi.
- [x] Model faylining alohida build run’i muvaffaqiyatli: [46387023722](https://github.com/Parviz1999-yg/Next.app/actions/runs/46387023722).
- [!] App integratsiyasi commit’i [74cc499](https://github.com/Parviz1999-yg/Next.app/commit/74cc49971b8549562ffd0aed527ad63e74a69a36) uchun build run [46387075455](https://github.com/Parviz1999-yg/Next.app/actions/runs/46387075455) hozircha navbatda; yakuniy natija tekshirilishi kerak.
- [ ] Brauzerda sahifani yangilab, loyiha nomi/sahna tahriri saqlanib qolishini real tekshirish.
- [ ] Model JSON’ining round-trip va schema invalid holatlari uchun avtomatlashtirilgan test qo‘shish.
- [ ] UX-07-18A qabulidan keyingina UX-07-18B canvas element CRUD bosqichiga o‘tish.

**Holat:** [~] Ma’lumot modeli, migratsiya va localStorage integratsiyasi kodga kiritildi. App integratsiyasi build’i va real brauzer sinovi hali yakunlanmagan; shu sababli 18A to‘liq qabul qilinmadi.

**Keyingi yagona ish:** App integratsiyasi build run’ini tekshirish va xato bo‘lsa tuzatish.


### UX-07-18A — Build va deploy tekshiruvi (2026-11-30)
- [x] Yakuniy kod commit’i: [4a1a180](https://github.com/Parviz1999-yg/Next.app/commit/4a1a18082394b3df2ecb007e619305f26b5ebd7c).
- [x] GitHub Actions build: [46387261933 — success](https://github.com/Parviz1999-yg/Next.app/actions/runs/46387261933).
- [x] GitHub Pages deploy: [46387261793 — success](https://github.com/Parviz1999-yg/Next.app/actions/runs/46387261793).
- [x] O‘zgarishlar diff’i tekshirildi: `src/styles.css` o‘zgarmagan; preview geometriyasiga tegilmagan.
- [x] Saqlash tugmasi handler’i qayta tekshirildi va haqiqiy `saveEditorProject(...)` chaqirig‘iga ulandi.
- [!] Real brauzer/Android qurilmada sahifani ochib, refresh’dan keyingi saqlash-tiklash round-trip sinovi bu muhitda bajarilmadi.
- [!] `isEditorProject` hozircha yuqori darajadagi maydonlarni tekshiradi; ichki scenes/tracks/clips/elements uchun chuqur runtime validatsiya hali yo‘q.
- [!] Hozirgi App hali legacy Scene state bilan ishlaydi; shu sababli yangi to‘liq Element/Effect/Keyframe modelining barcha maydonlari UI orqali tahrirlanmaydi va saqlash oqimiga ulanmagan. Bu 18B va undan keyingi bosqichlarda App’ni native EditorProject state’ga o‘tkazish zarurligini bildiradi.

**Tekshiruv xulosasi:** [~] CI build va Pages deploy muvaffaqiyatli. 18A’ning poydevori repoda mavjud, lekin real qurilma round-trip sinovi va nested schema validation bajarilmagani sababli bosqichni to‘liq qabul qilingan deb belgilamaymiz.

**Keyingi yagona ish:** UX-07-18A yakuniy mustahkamlash — nested schema validation va project persistence round-trip testini qo‘shish; undan keyin 18B canvas element CRUD.

### UX-07-18A — Nested validation va persistence testlari (2026-11-30)
- [x] `isEditorProject()` endi Project → Scene → Track → Clip → Element tuzilmasini chuqur tekshiradi.
- [x] Transform, style, gradient, shadow, effect, keyframe, metadata, clip vaqt chegaralari va element referenslari validatsiya qilinadi.
- [x] Takroriy scene/track/clip/element ID’lari va project davomiyligi bilan scene davomiyligi nomuvofiqligi rad etiladi.
- [x] `saveEditorProject()` noto‘g‘ri modelni localStorage’ga yozishdan oldin rad etadi; avvalgi to‘g‘ri saqlangan nusxa saqlanib qoladi.
- [x] `scripts/test-editor-model.mjs` qo‘shildi: schema, nested invalid data, save/load round-trip, invalid save va orphan clip holatlari sinovdan o‘tadi.
- [x] `npm run test:model` buyrug‘i qo‘shildi va GitHub Actions build workflow’iga ulandi.
- [x] Dastlabki build urinishida TypeScript strict-mode xatolari aniqlandi va tuzatildi; testlar xatolardan qat’i nazar muvaffaqiyatli ishlagani alohida tasdiqlandi.
- [x] Model testlari: [GitHub Actions run 46428319067 — success](https://github.com/Parviz1999-yg/Next.app/actions/runs/46428319067).
- [x] TypeScript + Vite build: run 46428319067 ichida success.
- [x] GitHub Pages deploy: [run 46428319034 — success](https://github.com/Parviz1999-yg/Next.app/actions/runs/46428319034).
- [!] Real Android/browser refresh round-trip sinovi hali foydalanuvchi qurilmasida bajarilishi kerak.
- [!] App hanuz legacy Scene state bilan ishlaydi; to‘liq EditorProject UI state’ga o‘tish keyingi alohida bosqich bo‘lib qoladi.

**Holat:** [~] Nested validator, invalid-save himoyasi va avtomatlashtirilgan round-trip testlari qo‘shildi; model testlari, TypeScript build va GitHub Pages deploy muvaffaqiyatli. Real qurilma sinovi va App’ni native EditorProject state’ga o‘tkazish hali qolgan.

**Keyingi yagona ish:** GitHub Actions test/build/deploy natijalarini tekshirish; xato chiqsa tuzatish. 18A qabulidan keyingina 18B canvas element CRUD boshlanadi.