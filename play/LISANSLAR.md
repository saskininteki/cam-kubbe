# Kullanılan açık kaynak parçalar

| Parça | Sürüm | Lisans | Ne için | Ticari kullanım |
|---|---|---|---|---|
| three (Three.js) | 0.187.0 | MIT | 3B çizim; Sky, OrbitControls, CSS2DRenderer eklentileri | Serbest; lisans metni korunmalı |
| @dgreenheck/ez-tree | 1.1.0 | MIT (paket ve depo) | Ağaç ve çalı üretimi | Serbest. Paketin içindeki kabuk ve yaprak resimlerinin kaynağı ve lisansı belirtilmemiş (depoda soru 30, 23 Aralık 2026'da açık). Bu yüzden **hiçbiri oyuna girmez**: derleme onları çıkarır; yapraklar `araclar/yaprak-ciz.py` ile çizildi, kabuk Poly Haven eucalyptus_bark (CC0) |
| esbuild | 0.28.2 | MIT | Kodu tek dosyada paketlemek (yalnız geliştirme aracı, oyuna girmez) | — |

SIMOC kodu kullanılmadı; yalnız referans olarak incelendi (`danisma/SIMOC-referans/`).
Gökyüzü, su, zemin dokusu, muz bitkileri, kaktüsler, mercanlar, insanlar ve kubbe kafesi bizim kodumuzla üretildi.

Lisans metinleri: `node_modules/three/LICENSE`, `node_modules/@dgreenheck/ez-tree/LICENSE`. Yayın sürümünde bu metinler oyunun "Hakkında" ekranına konacak.


## Poly Haven varlıkları (CC0, kamu malı) — `varliklar/`
Her birinin md5'i indirirken doğrulandı. Kaynak listesi: `varliklar/kaynaklar.json`.

| Varlık | Tür | Oyundaki kullanım | Yazar | Kaynak |
|---|---|---|---|---|
| leaves_forest_ground | doku | orman zemini | Dario Barresi, Dimitrios Savva | https://polyhaven.com/a/leaves_forest_ground |
| dry_ground_01 | doku | savan zemini | Rob Tuytel | https://polyhaven.com/a/dry_ground_01 |
| dry_ground_rocks | doku | sis çölü zemini | Rob Tuytel | https://polyhaven.com/a/dry_ground_rocks |
| farm_soil | doku | tarım toprağı | Amal Kumar | https://polyhaven.com/a/farm_soil |
| brown_mud | doku | bataklık çamuru | Rob Tuytel | https://polyhaven.com/a/brown_mud |
| coast_sand_01 | doku | kumsal ve okyanus tabanı | Rob Tuytel | https://polyhaven.com/a/coast_sand_01 |
| aerial_sand | doku | kubbe dışı çöl | Rob Tuytel | https://polyhaven.com/a/aerial_sand |
| dirty_concrete | doku | yaşam alanı ve beton | Rob Tuytel | https://polyhaven.com/a/dirty_concrete |
| palm_tree_bark | doku | tropik ağaç kabuğu | Dimitrios Savva, Rico Cilliers | https://polyhaven.com/a/palm_tree_bark |
| eucalyptus_bark | doku | savan ağacı kabuğu | Charlotte Baglioni | https://polyhaven.com/a/eucalyptus_bark |
| fern_02 | model | orman eğreltisi | Rob Tuytel, Rico Cilliers | https://polyhaven.com/a/fern_02 |
| calathea_orbifolia_01 | model | orman altı bitkisi | Rob Tuytel, Rico Cilliers | https://polyhaven.com/a/calathea_orbifolia_01 |
| anthurium_botany_01 | model | orman altı bitkisi | Rob Tuytel, Rico Cilliers | https://polyhaven.com/a/anthurium_botany_01 |
| shrub_03 | model | çalı | Rico Cilliers | https://polyhaven.com/a/shrub_03 |
| shrub_sorrel_01 | model | çalı | Rico Cilliers | https://polyhaven.com/a/shrub_sorrel_01 |
| crystalline_iceplant | model | çöl bitkisi | James Ray Cock, Jenelle van Heerden | https://polyhaven.com/a/crystalline_iceplant |
| rock_07 | model | kaya | Jenelle van Heerden | https://polyhaven.com/a/rock_07 |
| rock_09 | model | kaya | Jenelle van Heerden | https://polyhaven.com/a/rock_09 |
| pachira_aquatica_01 | model | orman ağacı (küçük) | Rob Tuytel, Rico Cilliers | https://polyhaven.com/a/pachira_aquatica_01 |


## Ekip karakterleri
- `karakterler/*.vrm`: projenin kendi VRoid Studio modelleri (Ada, Bora, Cem, Deniz, Ece, Fırat, Gül, Hakan), VRM 1.0 olarak dışa aktarıldı. Karakterler kurgusaldır. VRM içindeki izin ayarı: yeniden dağıtım yasak, değiştirme yasak, atıf gerekli.
- `varliklar/hafif/doku` ve `varliklar/hafif/model`: Poly Haven (CC0) dokularının ve modellerinin `araclar/hafiflet.py` ile küçültülmüş kopyaları (JPG → AVIF).
- `karakterler/hafif/*.vrm` ve `varliklar/hayvan/hafif/yilan.glb`: aynı modellerin `araclar/hafiflet.py` ile küçültülmüş kopyaları (dokular WebP; yılanda kullanılmayan animasyonlar çıkarıldı). Yılanın yazarı ve lisansı değişmez: animalanimator, CC BY 4.0.
- @pixiv/three-vrm 3.6.1: MIT lisanslı. VRM modellerini Three.js sahnesine yüklemek için kullanılıyor.


## Hayvanlar — `varliklar/hayvan/` (CC0 1.0, kamu malı; kaynak: poly.pizza)
| Dosya | Model | Yazar | Kaynak | Oyunda |
|---|---|---|---|---|
| geyik.glb | Deer | Quaternius | https://poly.pizza/m/T6Cs7tmMHJ | pigme keçinin yerine (geçici; CC0 keçi modeli bulunamadı) |
| domuz.glb | Pig | Quaternius | https://poly.pizza/m/TNvG3QUFlp | Ossabaw domuzu |
| balik.glb | Fish | Quaternius | https://poly.pizza/m/XWl86YFtpF | Nil tilapyası |
| kelebekbaligi.glb | Butterfly Fish | Quaternius | https://poly.pizza/m/s2MkBeSzGy | resif balıkları (tetik balığı yerine) |
| mavitang.glb | Blue Tang | Quaternius | https://poly.pizza/m/TQaMo8GTJl | resif balıkları |
| papagan_baligi.glb | Parrot Fish | Quaternius | https://poly.pizza/m/lj0WFfJkbb | resif balıkları |
| mercan_seti.glb | Coral Reef Set | MiniPoly | https://poly.pizza/m/74GL45Fvdh | beyin mercanı kolonileri |
| yilan.glb | Snake | Quaternius | https://poly.pizza/m/x9x0viZs8V | yılan |
| kus.glb | Bird | Quaternius | https://poly.pizza/m/gYYC0gYMnw | sinekkuşu (küçültülmüş) |
| ari.glb | Bee | Quaternius | https://poly.pizza/m/HvfIku26CK | bal arısı |

Tavuk, kızıl ayaklı kaplumbağa, yeşil anolis, dikenli istakoz ve galago bu projede kodla üretildi (`src/hayvanlar.js`). Akarlar, karıncalar, hamam böceği, katydid, tespih böceği, uğur böceği ve sivrisinek bu ölçekte görünmediği için şimdilik sahnede yok.


## Gerçekçi hayvan modelleri — `varliklar/hayvan/sf/` (Sketchfab; 21 Aralık 2026'da oyuna eklendi)
Ayrıntılar ve bağlantılar: `varliklar/hayvan/sf/KAYNAKLAR.md`. Oyundaki "Emeği geçenler" sayfası: `jenerik.html`.
CC BY 4.0 (yazar adı anılmalı): Piglet — sgrosjean; Chicken — pooiloui2; Tillapia Buttikoferi fish — ra_in_coat; Scrawled filefish — Paddlefish_MSM; Brain Coral (Platygyra daedalea) — jordanmakesmaps; Giant Tortoise, Beauval Zoo — nebulousflynn; Green anole — Aquariumplantsandsm; Hovering Hummingbird — LasquetiSpice; Bee — 7SkyArtist.
CC0: Panulirus longipes — Smithsonian.
Değişiklikler: üçgen sayısı azaltıldı, dokular 256–1024 px WebP'ye küçültüldü, metal/parlaklık haritaları kaldırıldı, mercan ve istakoz taramalarının altındaki zemin parçası kesildi.
Artık kullanılmayan poly.pizza modelleri (domuz, balık, resif balıkları, mercan seti, kuş, arı) klasörde duruyor; sahnede yalnız geyik (keçi yerine) ve yılan kullanılıyor.

Keçi (21 Aralık 2026): "Goat" — GerardoA400, CC BY 4.0, https://sketchfab.com/3d-models/5d7431517b634f4e9e8c0f3729cd9c59 (sadeleştirildi). Geyik modeli artık kullanılmıyor.
Yılan (21 Aralık 2026): "Black Mamba - Rigged Snake, 6 Science Anims" — Animal Animator (animalanimator), CC BY 4.0, https://sketchfab.com/3d-models/7427c67d7c954cb3a05c0830a8de8da6 (sadeleştirildi, renk tonu koyulaştırıldı). Quaternius yılanı ve geyik artık sahnede kullanılmıyor.

