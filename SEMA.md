# DersDar plan şeması ve içe aktarma

## 1. Excel / CSV (önerilen)
Veri ve Ayarlar → **Kendi Excel planımdan ders ekle**. `DersDar_Plan_Sablonu.xlsx` örnek biçimdir. Başlık adları esnektir
(Hafta, Ünite/Tema, Konu/İçerik, Kazanım/Öğrenme çıktısı, Süreç bileşenleri, Anahtar kavramlar, Yöntem, Ölçme-değerlendirme…).
Birleştirilmiş hücreler, aynı hafta numaralı çok satırlı kazanımlar, "7-8. Hafta" aralıkları ve tatil satırları işlenir. .xls yerine .xlsx kullanın.

## 2. JSON
Standart biçim (Excel sihirbazı "JSON indir" ile bunu üretir):
```json
{ "9 Matematik": { "name": "9. Sınıf Matematik", "align": "seq", "units": [
  { "haftaNo": "1", "unit": "…", "content": "…", "keywords": "…", "outcomes": "Kazanım satırı\nSüreç Bileşenleri:\na) …\nb) …" } ] } }
```
Alan adları: `unit, content, keywords, outcomes, assessment, explanation, methods, days, sdb, values, literacy, enrich, support, haftaNo`.
Yıllık plan biçimi (`meta` + `haftalikPlanlar`) de okunur. `align`: `seq` (tatil olmayan her hafta bir satır, varsayılan) veya `calno` (hafta numarası = takvim haftası). `offset`: tam sayı kaydırma.

## 3. Takvim paketi: `takvim.json`
Her yıl MEB takvimi yayımlanınca `takvimler` altına `"2027-2028": { start, end, skip, labels, off }` ekleyin; uygulama bulunca kullanıcıya "Takvimi uygula" der.
Tarihler `YYYY-AA-GG`; `skip` plan ilerlemeyen tatil aralıkları, `off` ders olmayan tekil resmî günlerdir.

## 4. Hazır planlar: `planlar/index.json`
```json
{ "planlar": [ { "file": "DKAB_9.json", "title": "9. Sınıf DKAB", "meta": "TYMM · 2026–2027" } ] }
```
Dosyaları `planlar/` klasörüne koyun; Drive bağlantısından bağımsız, tek dokunuşla eklenir.

## Testler
`python3 tests/make_fixtures.py && node tests/run.js && node tests/smoke.js`
