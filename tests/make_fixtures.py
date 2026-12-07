"""Test için örnek yıllık plan Excel dosyaları üretir (farklı biçimler)."""
import openpyxl, datetime
from openpyxl.styles import Font

# 1) MEB tarzı: birleşik Ay/Ünite hücreleri, bir haftada birden çok kazanım satırı, tatil satırları, başlık üstte
wb=openpyxl.Workbook(); ws=wb.active; ws.title='Yıllık Plan'
ws['A1']='2026-2027 EĞİTİM ÖĞRETİM YILI 9. SINIF MATEMATİK DERSİ ÜNİTELENDİRİLMİŞ YILLIK PLANI'
ws.merge_cells('A1:H1')
hdr=['AY','HAFTA','DERS SAATİ','ÜNİTE/TEMA','KONU (İÇERİK ÇERÇEVESİ)','ÖĞRENME ÇIKTILARI','SÜREÇ BİLEŞENLERİ','ÖLÇME VE DEĞERLENDİRME']
for i,h in enumerate(hdr,1): ws.cell(3,i,h).font=Font(bold=True)
rows=[
 ('EYLÜL','1. Hafta',4,'MANTIK','Önermeler','M.9.1.1. Önermeleri ifade eder.','a) Önerme örnekleri verir.\nb) Doğruluk değerini belirler.','Gözlem'),
 (None,'2. Hafta',4,None,'Bileşik önermeler','M.9.1.2. Bileşik önerme oluşturur.','a) Bağlaçları kullanır.','Soru-cevap'),
 (None,'2. Hafta',None,None,None,'M.9.1.3. Totoloji ve çelişkiyi ayırt eder.','',''),
 ('EKİM','3. Hafta',4,'KÜMELER','Küme kavramı','M.9.2.1. Kümeyi tanımlar.','a) Kümeyi gösterir.','Test'),
 (None,'4. Hafta',4,None,'Alt küme','M.9.2.2. Alt küme kurar.','a) Alt küme sayısını bulur.','Ödev'),
 (None,'5. Hafta',4,None,'İşlemler','M.9.2.3. Küme işlemlerini yapar.','a) Birleşim\nb) Kesişim','Yazılı'),
 ('KASIM','ARA TATİL (16-20 Kasım)',None,None,None,None,None,None),
 (None,'6. Hafta',4,'SAYILAR','Doğal sayılar','M.9.3.1. Doğal sayıları sıralar.','a) Sıralama yapar.','Gözlem'),
 (None,'7-8. Hafta',8,None,'Tam sayılar','M.9.3.2. Tam sayılarla işlem yapar.','a) Toplama\nb) Çıkarma','Yazılı'),
]
for r,row in enumerate(rows,4):
    for c,v in enumerate(row,1):
        if v is not None: ws.cell(r,c,v)
ws.merge_cells('D4:D6'); ws.merge_cells('D7:D9'); ws.merge_cells('D11:D12')
ws.merge_cells('B5:B6')
wb.save('plan_meb_tarzi.xlsx')

# 2) Basit şablon: tek satır = tek hafta, takvim haftası numaralı (tatil haftaları numara atlar)
wb=openpyxl.Workbook(); ws=wb.active; ws.title='Plan'
for i,h in enumerate(['Hafta','Ünite','Konu','Kazanım','Anahtar Kavramlar'],1): ws.cell(1,i,h)
data=[(1,'A','K1','Kz1','k1'),(2,'A','K2','Kz2','k2'),(3,'A','K3','Kz3','k3'),(4,'B','K4','Kz4','k4'),(5,'B','K5','Kz5','k5'),
      (6,'B','K6','Kz6','k6'),(7,'B','K7','Kz7','k7'),(8,'B','K8','Kz8','k8'),(10,'C','K9','Kz9','k9'),(11,'C','K10','Kz10','k10')]  # 9. hafta tatil
for r,row in enumerate(data,2):
    for c,v in enumerate(row,1): ws.cell(r,c,v)
wb.save('plan_basit_takvimno.xlsx')

# 3) Tarih hücreli ve sayısal hafta (1.0), ek sayfa, gizli sayfa
wb=openpyxl.Workbook(); ws=wb.active; ws.title='Plan'
for i,h in enumerate(['Hafta','Tarih','Ünite / Tema','Konu','Öğrenme Çıktısı','Yöntem ve Teknikler'],1): ws.cell(1,i,h)
for k in range(1,5):
    ws.cell(k+1,1,k); c=ws.cell(k+1,2,datetime.date(2026,9,14)+datetime.timedelta(days=7*(k-1))); c.number_format='dd.mm.yyyy'
    ws.cell(k+1,3,'Ü1'); ws.cell(k+1,4,'Konu %d & özel <karakter>'%k); ws.cell(k+1,5,'Çıktı %d'%k); ws.cell(k+1,6,'Anlatım, Soru-Cevap')
ws2=wb.create_sheet('Gizli'); ws2.sheet_state='hidden'; ws2['A1']='x'
wb.save('plan_tarihli.xlsx')

# 4) Bozuk: başlık yok
wb=openpyxl.Workbook(); ws=wb.active; ws['A1']='rastgele'; ws['B2']=5; wb.save('plan_basliksiz.xlsx')
open('plan_csv_noktalivirgul.csv','w',encoding='utf-8-sig').write('Hafta;Ünite;Konu;Kazanım\n1;Ü1;"Konu; 1";"Kz ""bir"""\n2;Ü1;Konu 2;Kz2\n')
open('eski.xls','wb').write(bytes.fromhex('D0CF11E0A1B11AE1')+b'0'*100)
print('ok')
