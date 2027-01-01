# LİTERA – TEST NOTLARI

**Proje Adı:** LİTERA – Her Kitap Yeni Bir Dünya  
**Test Tarihi:** 01.01.2027  
**Test Ortamı:** GitHub Codespaces  
**Kullanılan Teknolojiler:** Python, Flask, SQLite, HTML, CSS, JavaScript

## 1. Kitap Arama Testi
- **İşlem:** Arama alanına kitap adı yazıldı.
- **Beklenen Sonuç:** Girilen kitap adına uygun kitapların listelenmesi.
- **Sonuç:** BAŞARILI.
- **Açıklama:** Kitap arama özelliği doğru şekilde çalıştı.

## 2. Büyük/Küçük Harf Testi
- **İşlem:** Kitap isimleri farklı harf biçimleriyle arandı.
- **Beklenen Sonuç:** Büyük ve küçük harf kullanımından bağımsız arama yapılması.
- **Sonuç:** BAŞARILI.
- **Açıklama:** Arama işlemi farklı harf biçimlerinde doğru sonuç verdi.

## 3. Sonuç Bulunamadı Testi
- **İşlem:** Listede bulunmayan bir kitap adı arandı.
- **Beklenen Sonuç:** Kullanıcıya sonuç bulunamadığı mesajının gösterilmesi.
- **Sonuç:** BAŞARILI.
- **Açıklama:** Sonuç bulunamadığında bilgilendirme mesajı görüntülendi.

## 4. Temizle Butonu Testi
- **İşlem:** Arama yapıldıktan sonra Temizle butonuna basıldı.
- **Beklenen Sonuç:** Arama alanının temizlenmesi ve tüm kitapların tekrar listelenmesi.
- **Sonuç:** BAŞARILI.
- **Açıklama:** Temizle butonu beklendiği gibi çalıştı.

## 5. Navigasyon Testi
- **İşlem:** Ana Sayfa, Kitaplar, Ekle ve Hakkında bağlantıları kontrol edildi.
- **Beklenen Sonuç:** Her bağlantının doğru sayfayı açması.
- **Sonuç:** BAŞARILI.
- **Açıklama:** Tüm navigasyon bağlantıları sorunsuz çalıştı.

## 6. Mobil Görünüm Testi
- **İşlem:** Web sitesi mobil ekran boyutunda görüntülendi.
- **Beklenen Sonuç:** Sayfanın farklı ekran boyutlarına uyum sağlaması.
- **Sonuç:** BAŞARILI.
- **Açıklama:** Sayfa düzeni mobil görünümde kontrol edildi.

## 7. Kitap Ekleme Testi
- **İşlem:** Yeni bir kitap bilgisi girilerek kayıt oluşturuldu.
- **Beklenen Sonuç:** Kitabın listeye eklenmesi.
- **Sonuç:** BAŞARILI.
- **Açıklama:** Yeni kitap başarıyla eklendi ve listede görüntülendi.

## 8. Veritabanı Kalıcılık Testi
- **İşlem:** Kitap eklendikten sonra Flask sunucusu durdurulup yeniden başlatıldı.
- **Beklenen Sonuç:** Eklenen kitabın veritabanında korunması.
- **Sonuç:** BAŞARILI.
- **Açıklama:** Sunucu yeniden başlatıldığında eklenen kitap listede kalmaya devam etti.

## 9. Boş Kitap Adı Testi
- **İşlem:** Kitap adı girilmeden kayıt gönderilmeye çalışıldı.
- **Beklenen Sonuç:** Boş kitap adının kabul edilmemesi ve kullanıcıya uyarı gösterilmesi.
- **Sonuç:** BAŞARILI.
- **Açıklama:** Boş kitap adıyla kayıt oluşturulması engellendi.

---

## Genel Değerlendirme

LİTERA projesi kapsamında belirlenen dokuz test başarıyla tamamlanmıştır. Kitap arama, filtreleme, navigasyon, mobil uyumluluk, kitap ekleme, veritabanı kalıcılığı ve form doğrulama özellikleri kontrol edilmiş ve beklenen şekilde çalıştığı görülmüştür.

**Genel Test Sonucu: 9/9 BAŞARILI**