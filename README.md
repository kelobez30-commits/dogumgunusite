# Kedi Temalı Davetiye Şablonu

Bu klasör `templates` içinde çalışan, tek sayfalık bir kedi temalı doğum günü davetiyesi şablonu içerir.

Nasıl kullanılır:
- `index.html` dosyasını tarayıcıda açın (çift tıklayın).
- Metinleri ve tarih/saat/yer bilgilerini `index.html` içinde düzenleyin.
- `assets` klasörüne kendi görsellerinizi koyun ve `index.html` içindeki referansları güncelleyin.

Notlar:
- RSVP verileri sadece tarayıcı `localStorage` içinde saklanır; ortak kullanım için backend gerekir.
- Bu şablonu `site` klasörüne taşımak isterseniz, önce gerçek `site` klasörünü oluşturun (mevcut bir `site` adlı dosya varsa yeniden adlandırın).

Geliştirme fikirleri:
- Netlify Functions veya Firebase ile gerçek RSVP kaydı
- Fotoğraf galerisi için yükleme ve lightbox
- Yazdırılabilir PDF davetiye üretimi
