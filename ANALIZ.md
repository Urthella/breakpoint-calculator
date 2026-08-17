# Hedef Kitle Analizi — Yurt Dışından TL Mevduata Yatıranlar

*Ağustos 2026. Ürün kararlarının dayanağı; sürümle birlikte güncellenir.*

## Kitle segmentleri

1. **Gurbetçi birikimci** (ana segment): Almanya/Hollanda/Avusturya ağırlıklı, EUR
   kazanıyor, Türkiye'de hesabı var ya da açabilir. Motivasyon: EUR faizi ~%2-3
   iken TL'de %44+ görüyor. En büyük korkusu: kur şoku. Dil: TR + DE.
2. **Getiri avcısı yabancı**: TR bağı olmayan, "carry trade" mantığıyla bakan
   bireysel yatırımcı. Hesap açma ve vergi süreci en büyük engel. Dil: EN.
3. **Çift yerleşikli / dönüşlü**: Yılın bir kısmı Türkiye'de; TL geliri-gideri
   var, birikimi dövizde. Kararı dönemsel: "bu parayı 3 ay TL'de mi tutayım?"

## İhtiyaç haritası → ürün karşılığı

| İhtiyaç | Durum |
|---|---|
| Başabaş kuru hesabı (faiz vs kur) | ✅ Hesaplayıcı + interaktif grafik |
| Canlı kur (piyasa, Google'a denk) | ✅ Truncgil orta kur + hero çipleri |
| Güncel banka faizleri karşılaştırma | ✅ Elle güncellenen tablo (tarih + kaynak etiketli) + tek tık uygula |
| Güncel stopaj oranları | ✅ 09.07.2025 kararnamesi dilimleri (%17,5 / %15 / %10; döviz %25); vadeye göre otomatik öneri |
| Getiri dökümü (brüt/net, günlük-aylık-yıllık) | ✅ |
| Süreç bilgisi: hesap açma, transfer, dar mükellef vergisi, kampanya tuzakları, KKM durumu | ✅ Rehber/SSS (6 soru, 3 dil) |
| Çok dillilik | ✅ TR/EN/DE, tarayıcıdan algılama |
| Telefonda uygulama + çevrimdışı | ✅ PWA |
| Vadeye göre gerçekçi faiz (ters eğri) | ✅ Faiz eğrisi önerisi: 32g %46 (gerçek) / 92g ≈44 / 181g ≈41 / 365g ≈37 (tahmini, tarih etiketli, düzenlenebilir) |
| Vade yenileme / bileşik senaryo | ✅ "Yenile" seçeneği: her vadede stopaj kesilir, net faiz anaparaya eklenir; kısa-yenilemeli vs uzun-kilit karşılaştırılabilir |
| Açık/koyu tema seçimi | ✅ Otomatik/açık/koyu döngüsü, kalıcı |
| Geçmiş simülasyonu ("1 yıl önce yatırsaydın") | ⏳ P2 — ECB/Frankfurter geçmiş serisi (bu makinede erişim engelli; prod'da doğrulanmalı) |
| Kur alarmı / bildirim | ⏳ P3 — backend + Web Push ister |
| Banka faizlerinin otomatik güncellenmesi | ⏳ P3 — kaynakların API'si yok; Vercel cron + scraping fonksiyonu gerekir (kırılgan, ToS'a dikkat) |

## Veri kaynakları değerlendirmesi

- **Truncgil v4** (`finans.truncgil.com/v4/today.json`): canlı serbest piyasa,
  CORS açık, anahtarsız. Birincil kur kaynağı. Alış/satış → orta kur.
- **Frankfurter (ECB)**: günlük referans; geçmiş seriler var (P2 için).
  Bazı ağlarda erişim reddi görüldü — her zaman fallback'li kullan.
- **open.er-api.com**: günlük, anahtarsız, güvenilir fallback.
- **Banka faizleri**: açık API yok. Hesapkurdu/Hangikredi sayfaları var ama
  Hangikredi 403 veriyor; otomasyon kırılgan. Karar: repoda elle güncellenen,
  tarih etiketli veri (`BANKS` sabiti) — dürüst ve sürdürülebilir.
- **Stopaj**: mevzuat verisi; banka sayfalarından teyit (Denizbank + Yapı Kredi
  aynı dilimleri veriyor). Kararname değişiminde elle güncelle.

## Bilinçli tasarım kararları

- Loader/Lenis gibi dış bağımlılık yok: PWA hızı ve çevrimdışılık öncelikli;
  animasyonlar saf CSS/IO ile.
- Banka verisi "canlıymış gibi" sunulmaz; tarih ve kaynak her zaman görünür.
- Yatırım tavsiyesi verilmez; makas/masraf uyarıları hero'da ve footer'da.
