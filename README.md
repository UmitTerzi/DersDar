# DersDar

Öğretmenler için çevrimdışı çalışan haftalık ders programı, müfredat/kazanım takibi, yoklama ve not uygulaması.

**Adres:** https://umitterzi.github.io/DersDar/

## Kurulum
- Android (Chrome): ⋮ menü → *Uygulamayı yükle*. iPhone (Safari): Paylaş → *Ana Ekrana Ekle*.
- **Veri ve Ayarlar → Kendi Excel planımdan ders ekle**: herhangi bir branşın yıllık plan Excel'i (.xlsx/CSV) yüklenir, sütunlar otomatik tanınır.
- **Hazır DKAB planlarını yükle** ile 4–12. sınıf planları tek dokunuşla eklenir.
- **Öğretim yılı ve takvim** kartı: yıl arşivi, yeni yıl sihirbazı, tarih seçicili takvim düzenleyici, resmî takvim güncellemesi (`takvim.json`).

## Özellikler
Haftalık program (Cuma/özel gün saatleri, tatil ve resmî tatil günleri, "Şimdi/Sıradaki ders"), ders başlangıç-bitiş sesli/titreşimli uyarı (uygulama açıkken), kazanım ve süreç bileşeni takibi, nerede kaldım/ödev/not, sınıf listesi ve yoklama, .ics aktarma, yedekleme, yıllık plan ve program yazdırma.

## Gizlilik
Tüm veriler yalnızca kendi cihazınızdaki tarayıcı depolamasında tutulur; sunucuya gönderilmez. Yıl değişince veriler silinmez, arşivlenir. Yedek dosyası öğrenci bilgisi içerir, kişisel veri olarak koruyun.

## Dosyalar
`index.html`, `style.css`, `core.js`, `app.js`, `excel.js`, `sw.js`, `manifest.webmanifest`, `takvim.json`, `DersDar_Plan_Sablonu.xlsx`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`, `DKAB_Tum_Siniflar.json` (aynı klasörde yayınlanmalı). İsteğe bağlı: `planlar/`. Şema ve testler için `SEMA.md`, `tests/`.
