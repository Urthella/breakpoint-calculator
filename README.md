# Kırılma Noktası — TL Mevduat Başabaş Hesaplayıcı

Dövizini (USD/EUR) TL'ye çevirip vadeli mevduata yatıran birinin, vade sonunda
dövize geri dönüşünün **hangi kur seviyesine kadar kârlı olduğunu** hesaplar.

**Canlı:** https://kirilma-noktasi.vercel.app — PWA olarak telefona kurulabilir
(tarayıcı menüsünden "Ana ekrana ekle").

## Kullanım

Canlı adresi aç ya da `index.html` dosyasını tarayıcıda aç — kurulum,
bağımlılık, sunucu gerekmez.

## Deploy

Vercel projesi: `kirilma-noktasi` (CLI ile bağlı). Güncelleme yayınlamak için
klasör içinde:

```bash
vercel deploy --prod --yes
```
Açılışta güncel kuru internetten çekmeyi dener (ECB/Frankfurter, olmazsa
open.er-api.com); çevrimdışıysa kuru elle girebilirsin.

## Hesap mantığı

- **Net faiz çarpanı:** `i_net = brüt faiz × (gün ÷ 365) × (1 − stopaj)`
- **Kırılma (başabaş) kuru:** `R_başabaş = R_bugün × (1 + i_net) ÷ (1 + i_döviz)`
  - `i_döviz`: dövizde kalsaydın alacağın alternatif net faiz (varsayılan 0)
- Vade sonunda kur `R_başabaş`ın **altındaysa** dövize dönüşte kâr, üstündeyse zarar.
- Senaryo bölümü, beklenen yıllık kur artışını vadeye bileşik uygulayıp
  (`R_beklenen = R_bugün × (1+g)^(gün/365)`) kâr/zararı gösterir.

## Varsayımlar

- Basit faiz (gün/365), stopaj yalnızca faizden kesilir.
- Kur makası, masraflar ve vergi istisnaları hariç; bireysel mevduatta kur
  kazancı vergisiz varsayılır.
- Stopaj önerisi vadeye göre otomatik doldurulur (≤6 ay %17,5, ≤1 yıl %15,
  >1 yıl %10) ama oranlar kararnameyle değişir — bankandan teyit et.

Bilgilendirme amaçlıdır; yatırım tavsiyesi değildir.

## Lisans

[MIT](LICENSE)
