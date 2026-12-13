# EvHay - Evcil Hayvan Sahiplendirme Platformu

EvHay, evcil hayvan sahiplenmek isteyen kişilerle hayvanını sahiplendirmek zorunda kalan kullanıcıları bir araya getirmek amacıyla geliştirdiğim web tabanlı bir ilan ve eşleştirme platformudur.

Bu projeyi Ağ Tabanlı Programlamaya Giriş dersi kapsamında, temel web teknolojilerinin (HTML, CSS, JavaScript) çalışma mantığını pekiştirmek için geliştirdim.

## Proje Özellikleri

* **İlan Oluşturma:** Sahiplendirilmek istenen hayvanın türü, yaşı, sağlık durumu, çocuklarla ve diğer evcil hayvanlarla uyumu gibi temel bilgilerin girilebildiği form yapısı.
* **İlan Listeleme ve Yönetim:** Eklenen ilanların ana sayfada kart yapısında dinamik olarak görüntülenmesi ve gerektiğinde listeden kaldırılabilmesi.
* **Kriterlere Göre Eşleştirme:** Sahiplenmek isteyen kullanıcının yaşam koşullarına (evde çocuk veya başka hayvan bulunma durumu, tercih edilen tür vb.) göre uygun ilanların filtrelenmesi.
* **Tarayıcı Tabanlı Veri Saklama:** Girilen ilanların sayfa yenilendiğinde kaybolmaması için verilerin tarayıcının localStorage alanında tutulması.
* **Duyarlı (Responsive) Tasarım:** Farklı ekran boyutlarına uyum sağlayan sade arayüz.

## Kullanılan Teknolojiler

* **HTML:** Sayfa iskeleti ve form yapıları (index.html, ilan_formu.html, about.html)
* **CSS:** Sayfa düzeni, Flexbox yerleşimleri ve medya sorguları (stil.css)
* **JavaScript:** DOM manipülasyonu, form doğrulama, filtreleme mantığı ve veri tabanı yönetimi (uygulama.js)
* **Veritabanı:** Supabase (`ilanlar` ve `basvurular` tabloları)

## Kurulum ve Çalıştırma

Proje harici bir sunucu veya kurulum gerektirmez. Çalıştırmak için:

1. Repoyu bilgisayarınıza indirin veya klonlayın:
   ```bash
   git clone [https://github.com/iremozkaya/EvHay.git](https://github.com/iremozkaya/EvHay.git)

Proje tanıtım videosu:
https://drive.google.com/drive/folders/1h2c0Rb5TIUIFmNMPGjX-C9drb82z4xj8
