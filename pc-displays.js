(function(){
const records={
 "Acer Aspire A315-57G": {
  "source": "https://www.acer.com/ae-en/laptops/aspire/aspire-3-intel/pdp/NX.HZREM.012",
  "options": [
   "LCD · 1920 × 1080 · ComfyView · Rétroéclairage LED · 16:9"
  ],
  "version": "A315-57G-53BT",
  "size": "15,6″"
 },
 "Acer Aspire A315-58": {
  "source": "https://www.acer.com/ae-en/laptops/aspire/aspire-3-intel/pdp/NX.ADDEM.005",
  "options": [
   "LCD · 1920 × 1080 · ComfyView · Rétroéclairage LED · 16:9"
  ],
  "version": "A315-58-316A",
  "size": "15,6″"
 },
 "Acer Aspire A315-58G": {
  "source": "https://www.acer.com/at-de/laptops/aspire/aspire-3-intel/pdp/NX.ADUEV.008",
  "options": [
   "LCD · IPS · 1920 × 1080 · ComfyView · Rétroéclairage LED · 16:9"
  ],
  "version": "A315-58G-59VD",
  "size": "15,6″"
 },
 "Acer Aspire A317-32": {
  "source": "https://www.acer.com/fr-fr/laptops/aspire/aspire-3-intel/pdp/NX.HF2EF.028",
  "options": [
   "LCD · 1600 × 900 · CineCrystal · Rétroéclairage LED · 16:9"
  ],
  "version": "A317-32-C95Q",
  "size": "17,3″"
 },
 "Acer Aspire A515-55T": {
  "source": "https://store.acer.com/en-us/aspire-5-laptop-a515-55t-53ap",
  "options": [
   "1366 × 768 · LCD · ComfyView · Rétroéclairage LED · 16:9 · Tactile"
  ],
  "version": "A515-55T-53AP",
  "size": "15,6″"
 },
 "Acer Aspire A515-56": {
  "source": "https://www.acer.com/fr-fr/laptops/aspire/aspire-5-intel/pdp/NX.A1GEF.00Z",
  "options": [
   "LCD · IPS · 1920 × 1080 · ComfyView · Rétroéclairage LED · 16:9"
  ],
  "version": "NX.A1GEF.00Z",
  "size": "15,6″"
 },
 "Acer Aspire A515-56G": {
  "source": "https://www.acer.com/fr-fr/laptops/aspire/aspire-5-intel/pdp/NX.AUMEF.002",
  "options": [
   "LCD · 1920 × 1080 · IPS · ComfyView · Rétroéclairage LED · 16:9"
  ],
  "version": "A515-56G-557K",
  "size": "15,6″"
 },
 "Acer Aspire A515-56S": {
  "source": null,
  "options": [],
  "version": ""
 },
 "Acer Aspire A515-56T": {
  "source": "https://store.acer.com/en-us/aspire-5-laptop-a515-56t-39hn",
  "options": [
   "IPS · 1920 × 1080 · 16:9 · Tactile"
  ],
  "version": "A515-56T-39HN",
  "size": "15,6″"
 },
 "Acer Aspire A515-57": {
  "source": "https://www.acer.com/gb-en/laptops/aspire/aspire-5-intel/pdp/NX.KN4EK.001",
  "options": [
   "LCD · IPS · 1920 × 1080 · ComfyView · 60 Hz · 16:9 · Non tactile"
  ],
  "version": "A515-57-545P",
  "size": "15,6″"
 },
 "Acer Aspire A515-57G": {
  "source": "https://www.acer.com/ch-fr/laptops/aspire/aspire-5-intel/pdp/NX.K9VEZ.001",
  "options": [
   "LCD · IPS · ComfyView"
  ],
  "version": "A515-57G-77YN",
  "size": ""
 },
 "Acer Aspire A515-57T": {
  "source": null,
  "options": [],
  "version": ""
 },
 "Acer Aspire A715-41G": {
  "source": "https://www.acer.com/ee-en/laptops/aspire/aspire-7-amd/pdp/NH.Q8LEL.007",
  "options": [
   "LCD · IPS · 1920 × 1080 · ComfyView · Rétroéclairage LED · 16:9"
  ],
  "version": "A715-41G-R944",
  "size": "15,6″"
 },
 "Acer Nitro AN514-54": {
  "source": null,
  "options": [],
  "version": ""
 },
 "Acer Nitro AN515-43": {
  "source": "https://store.acer.com/en-us/laptops/nitro-5-gaming-laptop-an515-43-r0zx",
  "options": [
   "LCD · 1920 × 1080 · Rétroéclairage LED · 16:9"
  ],
  "version": "AN515-43-R0ZX",
  "size": "15,6″"
 },
 "Acer Nitro AN515-44": {
  "source": "https://www.acer.com/ae-en/laptops/nitro/nitro-5-amd/pdp/NH.Q9HEM.006",
  "options": [
   "LCD · IPS · 1920 × 1080 · ComfyView · Rétroéclairage LED · 16:9"
  ],
  "version": "AN515-44-R9FT",
  "size": "15,6″"
 },
 "Acer Nitro AN515-45": {
  "source": "https://www.acer.com/ch-fr/laptops/nitro/nitro-5-amd/pdp/NH.QBREZ.00B",
  "options": [
   "LCD · IPS · 1920 × 1080 · ComfyView · Rétroéclairage LED · 144 Hz · 16:9"
  ],
  "version": "NH.QBREZ.00B",
  "size": "15,6″"
 },
 "Acer Nitro AN515-52": {
  "source": "https://www.acer.com/fr-fr/laptops/nitro/nitro-5/pdp/NH.Q3XEF.004",
  "options": [
   "LCD · IPS · 1920 × 1080 · ComfyView · Rétroéclairage LED · 16:9"
  ],
  "version": "AN515-52-57SH",
  "size": "15,6″"
 },
 "Acer Nitro AN515-53": {
  "source": null,
  "options": [],
  "version": ""
 },
 "Acer Nitro AN515-54": {
  "source": "https://www.acer.com/fr-fr/laptops/nitro/nitro-5/pdp/NH.Q5BEF.01V",
  "options": [
   "LCD · IPS · 1920 × 1080 · ComfyView · Rétroéclairage LED · 16:9"
  ],
  "version": "AN515-54-5137",
  "size": "15,6″"
 },
 "Acer Nitro AN515-55": {
  "source": "https://www.acer.com/ae-en/laptops/nitro/nitro-5/pdp/NH.Q7MEM.013",
  "options": [
   "LCD · IPS · 1920 × 1080 · ComfyView · Rétroéclairage LED · 16:9"
  ],
  "version": "AN515-55-5715",
  "size": "15,6″"
 },
 "Acer Nitro AN515-56": {
  "source": "https://www.acer.com/za-en/laptops/nitro/nitro-5/pdp/NH.QANEA.001",
  "options": [
   "LCD · IPS · 1920 × 1080 · ComfyView · Rétroéclairage LED · 144 Hz · 16:9"
  ],
  "version": "AN515-56-554Y",
  "size": "15,6″"
 },
 "Acer Nitro AN515-57": {
  "source": "https://www.acer.com/ae-en/laptops/nitro/nitro-5/pdp/NH.QELEM.00A",
  "options": [
   "LCD · IPS · 1920 × 1080 · ComfyView · Rétroéclairage LED · 144 Hz · 16:9"
  ],
  "version": "AN515-57-50A8",
  "size": "15,6″"
 },
 "Acer Nitro AN517-41": {
  "source": "https://www.acer.com/za-en/laptops/nitro/nitro-5-amd/pdp/NH.QAREA.003",
  "options": [
   "LCD · IPS · 1920 × 1080 · ComfyView · Rétroéclairage LED · 144 Hz · 16:9"
  ],
  "version": "AN517-41-R7MK",
  "size": "17,3″"
 },
 "Acer Nitro AN517-51": {
  "source": "https://store.acer.com/en-us/nitro-5-gaming-laptop-an517-51-784h",
  "options": [
   "LCD · 1920 × 1080 · Rétroéclairage LED · 16:9"
  ],
  "version": "AN517-51-784H",
  "size": "17,3″"
 },
 "Acer Nitro AN517-52": {
  "source": "https://store.acer.com/en-ca/nitro-5-gaming-laptop-an517-52-72qf",
  "options": [
   "IPS · 1920 × 1080 · LCD · ComfyView · Rétroéclairage LED · 16:9"
  ],
  "version": "AN517-52-72QF",
  "size": "17,3″"
 },
 "Acer Nitro AN517-53": {
  "source": "https://www.acer.com/il-en/laptops/nitro/nitro-5/pdp/NH.QBKEC.003",
  "options": [
   "LCD · IPS · 1920 × 1080 · ComfyView · Rétroéclairage LED · 16:9"
  ],
  "version": "AN517-53-744M",
  "size": "17,3″"
 },
 "Acer Nitro AN517-54": {
  "source": "https://www.acer.com/fr-fr/laptops/nitro/nitro-5/pdp/NH.QFCEF.002",
  "options": [
   "LCD · 1920 × 1080 · IPS · ComfyView · Rétroéclairage LED · 144 Hz · 16:9"
  ],
  "version": "AN517-54-7235",
  "size": "17,3″"
 },
 "Acer Nitro AN715-51": {
  "source": null,
  "options": [],
  "version": ""
 },
 "Acer Nitro AN715-52": {
  "source": "https://store.acer.com/en-ca/nitro-7-gaming-laptop-an715-52-713e",
  "options": [
   "1920 × 1080 · LCD · IPS · ComfyView · Rétroéclairage LED · 16:9"
  ],
  "version": "AN715-52-713E",
  "size": "15,6″"
 },
 "Dell Latitude 3120": {
  "source": "https://www.dell.com/support/manuals/da-dk/latitude-11-3120-2-in-1-laptop/lat3120_ss/sk%C3%A6rm?guid=guid-a12261e3-b9ef-4410-b720-93185a6f8b60&lang=da-dk",
  "options": [
   "1366 × 768 · TN · 220 nits · 60 Hz · Non tactile · 600:1 · 20 ms · 135 ppp · Mat · 2,8 W max",
   "1366 × 768 · IPS · 220 nits · 60 Hz · Tactile · 700:1 · 45 ms · 135 ppp · 2-en-1 · Brillant · Stylet · 4 W max"
  ],
  "size": "11,6″",
  "version": "",
  "common": "Zone active 256,12 × 144 mm · Pas de pixel 0,1875 mm"
 },
 "Dell Latitude 3140": {
  "source": "https://www.dell.com/support/manuals/fr-lr/latitude-11-3140-2-in-1-laptop/latitude-3140-setup-and-specifications/%C3%A9cran?guid=guid-73e1ca36-2dcd-41d4-b0bd-abbae75a1deb&lang=fr-fr",
  "options": [
   "1366 × 768 · TN · 220 nits · 60 Hz · 45 % (NTSC) · 600:1 · 20 ms · Non tactile",
   "1366 × 768 · IPS · 220 nits · 60 Hz · 50 % (NTSC) · 700:1 · 45 ms · Tactile · Dragontrail Pro"
  ],
  "size": "11,6″",
  "version": ""
 },
 "Dell Latitude 3190": {
  "source": "https://www.dell.com/support/manuals/cs-cz/latitude-11-3190-laptop/latitude_3190_owners_manual/displej?guid=guid-94a7f52e-531b-417a-9f07-8613cfd80d4f&lang=cs-cz",
  "options": [
   "1366 × 768 · 220 nits · 60 Hz"
  ],
  "size": "11,6″",
  "version": ""
 },
 "Dell Latitude 3301": {
  "size": "13,3″",
  "version": "",
  "common": "60 Hz",
  "options": [
   "FHD · 300 nits · 166 ppp",
   "HD · 220 nits · 118 ppp"
  ],
  "source": "https://www.dell.com/support/manuals/fr-be/latitude-13-3301-laptop/latitude_3301_setupspecs/display?guid=guid-dff957f3-ff2d-4fe8-82bd-8f0f8278fa71&lang=en-us"
 },
 "Dell Latitude 3310": {
  "source": "https://www.dell.com/en-ie/shop/parts/apd/dell-338-cm-133-lcd-notebook-screen/p8mr0/p8mr0",
  "options": [
   "LCD · WLED · 1920 × 1080 · 220 nits · eDP 1.2"
  ],
  "version": "Dell P8MR0 · 2-en-1",
  "size": "13,3″"
 },
 "Dell Latitude 3320": {
  "source": "https://www.dell.com/support/manuals/ja-jp/latitude-13-3320-laptop/lati_3320_ss/%E3%83%87%E3%82%A3%E3%82%B9%E3%83%97%E3%83%AC%E3%82%A4?guid=guid-b3067c0e-3477-4766-83e5-50c50b4f2f62&lang=ja-jp",
  "options": [
   "1920 × 1080 · WVA · 250 nits · 60 Hz · Non tactile · 45% NTSC · 600:1 · 166 ppp"
  ],
  "size": "13,3″",
  "version": ""
 },
 "Dell Latitude 3330": {
  "source": "https://www.dell.com/support/manuals/ja-jp/latitude-13-3330-laptop/lat-3330_sg-specs/%E3%83%87%E3%82%A3%E3%82%B9%E3%83%97%E3%83%AC%E3%82%A4?guid=guid-b2e6392d-39c7-426d-b3a0-3d9fce92c858&lang=ja-jp",
  "options": [
   "1920 × 1080 · WVA · 250 nits · 60 Hz · 45% NTSC · 600:1 · 166 ppp",
   "1920 × 1080 · WVA · 300 nits · 60 Hz · 72% NTSC · 600:1 · 166 ppp"
  ],
  "size": "13,3″",
  "version": ""
 },
 "Dell Latitude 3340": {
  "size": "",
  "options": [
   "1366 × 768 · 200 nits · 60 Hz"
  ],
  "version": "Ancienne génération · vérifier le manuel",
  "source": "https://dl.dell.com/topicspdf/latitude-3340-laptop_owners-manual_en-us.pdf#page=44"
 },
 "Dell Latitude 3420": {
  "source": "https://www.dell.com/support/manuals/tr-tr/latitude-14-3420-laptop/latitude_3420_ss/ekran?guid=guid-5579fc11-9b22-44fa-ba0d-ae67ba34e9f8&lang=tr-tr",
  "options": [
   "1366 × 768 · TN · 220 nits · 60 Hz · Non tactile · NTSC %45 Tipi · 300:1 · 25 ms · 112 ppp",
   "1920 × 1080 · WVA · 250 nits · 60 Hz · Non tactile · NTSC %45 Tipi · 700:1 · 35 ms · 157 ppp",
   "1920 × 1080 · WVA · 300 nits · 60 Hz · Tactile · NTSC %72 Tipi · 700:1 · 35 ms · 157 ppp"
  ],
  "size": "14″",
  "version": ""
 },
 "Dell Latitude 3430": {
  "size": "14″",
  "version": "",
  "common": "60 Hz",
  "options": [
   "1366 × 768 · TN · 220 nits · non tactile",
   "1920 × 1080 · WVA · 250 nits · non tactile",
   "1920 × 1080 · WVA · 300 nits · tactile"
  ],
  "source": "https://www.dell.com/support/manuals/fr-be/latitude-14-3430-laptop/latitude_3430_setup-and-specifications_a00/display?guid=guid-5579fc11-9b22-44fa-ba0d-ae67ba34e9f8&lang=en-us"
 },
 "Dell Latitude 3440": {
  "source": "https://www.dell.com/support/manuals/pl-pl/latitude-14-3440-laptop/latitude_3440_ss/wy%C5%9Bwietlacz?guid=guid-b95863c6-ee3b-4e9d-88fc-bce2b2f96aa2&lang=po-pl",
  "options": [
   "1366 × 768 · TN · 220 nits · 60 Hz · Non tactile · 45% (NTSC) · 300:1 · 25 ms · 112 ppp",
   "1920 × 1080 · WVA · IPS · 250 nits · 60 Hz · Non tactile · 45% (NTSC) · 500:1 · 157 ppp",
   "1920 × 1080 · WVA · IPS · 300 nits · 60 Hz · Tactile · 72% (NTSC) · 600:1 · 35 ms · 157 ppp"
  ],
  "size": "14″",
  "version": ""
 },
 "Dell Latitude 3450": {
  "source": "https://www.dell.com/support/manuals/nl-nl/latitude-14-3450-laptop/lati_3450_om/beeldscherm?guid=guid-48242506-1078-4a27-ab7f-50b87345094c",
  "options": [
   "1366 × 768 · TN · 220 nits · 60 Hz · Non tactile · 45% (NTSC) · 400:1 · 25 ms · 112 ppp",
   "1920 × 1080 · IPS · 250 nits · 60 Hz · Non tactile · 45% (NTSC) · 700:1 · 35 ms · 157 ppp",
   "1920 × 1080 · IPS · 300 nits · 60 Hz · Tactile · 72% (NTSC) · 700:1 · 35 ms · 157 ppp",
   "1920 × 1080 · IPS · 400 nits · 60 Hz · Non tactile · 100% sRGB · 1500:1 · 35 ms · 157 ppp"
  ],
  "size": "14″",
  "version": ""
 },
 "Dell Latitude 3520": {
  "source": "https://www.dell.com/en-gb/shop/parts/apd/dell-396-cm-156-lcd-notebook-screen/1pw4y/1pw4y",
  "options": [
   "LCD · WLED · 1920 × 1080 · 250 nits · eDP 1.2 · Antireflet"
  ],
  "version": "Dell 1PW4Y",
  "size": "15,6″"
 },
 "Dell Latitude 3530": {
  "size": "15,6″",
  "version": "",
  "common": "60 Hz",
  "options": [
   "1366 × 768 · TN · 220 nits · non tactile",
   "1920 × 1080 · WVA · 250 nits · non tactile",
   "1920 × 1080 · WVA · 250 nits · tactile"
  ],
  "source": "https://www.dell.com/support/manuals/fr-be/latitude-15-3530-laptop/latitude-3530-setup-and-specifications/display?guid=guid-5579fc11-9b22-44fa-ba0d-ae67ba34e9f8&lang=en-us"
 },
 "Dell Latitude 3540": {
  "source": "https://www.dell.com/en-gb/shop/parts/apd/dell-396-cm-156-lcd-notebook-screen/k1rfc/k1rfc",
  "options": [
   "LCD · WLED · 1920 × 1080"
  ],
  "version": "Dell K1RFC",
  "size": "15,6″"
 },
 "Dell Latitude 3550": {
  "source": "https://www.dell.com/support/manuals/tr-tr/latitude-15-3550-laptop/lati_3550_om/ekran?guid=guid-89a004a6-44ce-491b-a391-690d00fbef15&lang=tr-tr",
  "options": [
   "1366 × 768 · TN · 220 nits · 60 Hz · Non tactile · %45 (NTSC) · 500:1 · 25 ms · 100 ppp",
   "1920 × 1080 · IPS · 250 nits · 60 Hz · Non tactile · %45 (NTSC) · 700:1 · 35 ms · 141 ppp",
   "1920 × 1080 · IPS · 250 nits · 60 Hz · Tactile · %45 (NTSC) · 700:1 · 35 ms · 141 ppp"
  ],
  "size": "15,6″",
  "version": ""
 },
 "Dell Latitude 5310": {
  "source": "https://www.dell.com/support/manuals/fr-ma/latitude-13-5310-2-in-1-laptop/lati_5310_2_in_1_setupspecs/affichage?guid=guid-edbe172d-92c0-4696-9a23-8c37949a72c1&lang=fr-fr",
  "options": [
   "1920 × 1080 · WVA · 255 nits · 60 Hz · Tactile · 72 % (NTSC) · 30 Ms"
  ],
  "size": "13,3″",
  "version": "2-en-1"
 },
 "Dell Latitude 5320": {
  "source": "https://www.dell.com/support/manuals/pl-pl/latitude-13-5320-2-in-1-laptop/latitude_5320_setup_and_specs/wy%C5%9Bwietlacz?guid=guid-cc17076b-4f1c-4f73-939f-25f71d6a5ed4&lang=po-pl",
  "options": [
   "1920 × 1080 · WVA · 300 nits · 60 Hz · Tactile · 72% NTSC · 800:1 · 35 ms · 166 ppp"
  ],
  "size": "13,3″",
  "version": ""
 },
 "Dell Latitude 5330": {
  "source": "https://www.dell.com/support/manuals/tr-tr/latitude-13-5330-laptop/latitude_5330_ss/ekran?guid=guid-383889a4-986f-4f75-84a2-6644fd50c5c8&lang=tr-tr",
  "options": [
   "1920 × 1080 · WVA · 250 nits · 60 Hz · Non tactile · %45 NTSC tipik · 800:1 · 35 ms · 166 ppp",
   "1920 × 1080 · WVA · 400 nits · 60 Hz · Non tactile · %100 sRGB tipik · 1000:1 · 35 ms · 166 ppp",
   "1920 × 1080 · WVA · 300 nits · 60 Hz · Tactile · %72 NTSC tipik · 700:1 · 35 ms · 166 ppp",
   "1920 × 1080 · WVA · 270 nits · 60 Hz · Tactile · %100 sRGB tipik · 600:1 · 35 ms · 166 ppp"
  ],
  "size": "13,3″",
  "version": ""
 },
 "Dell Latitude 5340": {
  "source": "https://www.dell.com/support/manuals/nl-be/latitude-13-5340-2-in-1-laptop/latitude-5340-owners-manual/beeldscherm?guid=guid-26d04894-a7e4-41b2-9105-a3a00289a077&lang=nl-nl",
  "options": [
   "1920 × 1080 · IPS · 250 nits · 60 Hz · Non tactile · Standaard 45% NTSC · 800:1 · 35 ms · 166 ppp",
   "1920 × 1080 · IPS · 400 nits · 60 Hz · Non tactile · 100% sRGB (standaard) · 1000:1 · 35 ms · 166 ppp",
   "1920 × 1080 · IPS · 300 nits · 60 Hz · Tactile · Standaard 72% NTSC · 700:1 · 35 ms · 166 ppp",
   "1920 × 1080 · IPS · 270 nits · 60 Hz · Tactile · Standaard 72% NTSC · 800:1 · 35 ms · 166 ppp"
  ],
  "size": "13,3″",
  "version": ""
 },
 "Dell Latitude 5350": {
  "source": "https://www.dell.com/support/manuals/de-at/latitude-13-5350-2-in-1-laptop/latitude-5350-owners-manual/display?guid=guid-26c53099-b0c1-4576-8a59-ed18f006f455&lang=de-de",
  "options": [
   "1920 × 1080 · IPS · 60 Hz · Non tactile · 45 % NTSC · 800:1 · 166 ppp",
   "1920 × 1080 · IPS · 60 Hz · Non tactile · 100 % sRGB · 000:1 · 166 ppp",
   "1920 × 1080 · IPS · 300 nits · 60 Hz · Tactile · 72 % NTSC · 700:1 · 166 ppp",
   "1920 × 1080 · IPS · 300 nits · 60 Hz · Tactile · 72 % NTSC · 800:1 · 166 ppp"
  ],
  "size": "13,3″",
  "version": ""
 },
 "Dell Latitude 5400": {
  "size": "14″",
  "options": [
   "HD 1366 × 768 · Non tactile · 112 ppp · 400:1 · 2,4 W max",
   "FHD 1920 × 1080 · Grand angle · Non tactile · 157 ppp · 700:1 · 2,8 W max",
   "FHD 1920 × 1080 · Grand angle · Tactile · 157 ppp · 700:1 · 3,15 W max"
  ],
  "version": "",
  "source": "https://downloads.dell.com/topicspdf/latitude-14-5400-laptop_Owners-Manual2_en-us.pdf#page=18",
  "common": "WLED · 16:9 · Antireflet · 220 nits · 60 Hz · Zone active 309,4 × 173,95 mm"
 },
 "Dell Latitude 5410": {
  "source": "https://www.dell.com/en-us/shop/parts/apd/dell-140-fhd-non-touch-anti-glare-lcd-with-bracket-for-latitude-5410-5411/f6wm6/f6wm6",
  "options": [
   "LCD · WLED · Full HD · eDP 1.3 · Antireflet"
  ],
  "version": "Dell F6WM6",
  "size": "14″"
 },
 "Dell Latitude 5411": {
  "source": "https://www.dell.com/en-gb/shop/parts/apd/dell-356-cm-14-lcd-notebook-screen/1v5hh/-?platformCode=latitude5411",
  "options": [
   "LCD · 1920 × 1080 · 220 nits · eDP 1.2 · Antireflet"
  ],
  "version": "Dell 1V5HH",
  "size": "14″"
 },
 "Dell Latitude 5420": {
  "source": "https://www.dell.com/en-sg/shop/parts/apd/dell-356-cm-14-lcd-notebook-screen/t066t/t066t",
  "options": [
   "LCD · WLED · 1920 × 1080 · 300 nits · eDP 1.3 · Antireflet"
  ],
  "version": "Dell T066T",
  "size": "14″"
 },
 "Dell Latitude 5421": {
  "source": "https://www.dell.com/support/manuals/nl-nl/latitude-14-5421-laptop/latitude_5421_setup_and_specs/beeldscherm?guid=guid-be7f32b8-7b25-4a19-86e5-60f9ffd24d1b&lang=nl-nl",
  "options": [
   "1366 × 768 · TN · 220 nits · 60 Hz · Non tactile · NTSC standaard 45% · 300:1 · 25 ms · 112 ppp",
   "1920 × 1080 · WVA · 250 nits · 60 Hz · Non tactile · NTSC standaard 45% · 600:1 · 35 ms · 157 ppp",
   "1920 × 1080 · WVA · 400 nits · 60 Hz · Non tactile · sRGB 100% (standaard) · 1000:1 · 35 ms · 157 ppp",
   "1920 × 1080 · WVA · 300 nits · 60 Hz · Tactile · NTSC 72% (standaard) · 600:1 · 35 ms · 157 ppp",
   "1920 × 1080 · WVA · 300 nits · 60 Hz · Tactile · sRGB 100% · 600:1 · 35 ms · 157 ppp"
  ],
  "size": "14″",
  "version": ""
 },
 "Dell Latitude 5430": {
  "source": "https://www.dell.com/en-gb/shop/parts/apd/dell-356-cm-14-lcd-notebook-screen/vc07y/vc07y",
  "options": [
   "LCD · WLED · 1920 × 1080 · 400 nits · eDP 1.4 · Antireflet"
  ],
  "version": "Dell VC07Y",
  "size": "14″"
 },
 "Dell Latitude 5431": {
  "source": "https://www.dell.com/en-my/shop/parts/apd/dell-356-cm-14-lcd-notebook-screen/twkv9/twkv9",
  "options": [
   "LCD · WLED · 1920 × 1080 · 250 nits · eDP 1.2 · Antireflet"
  ],
  "version": "Dell TWKV9",
  "size": "14″"
 },
 "Dell Latitude 5440": {
  "source": "https://www.dell.com/en-my/shop/parts/apd/dell-356-cm-14-lcd-notebook-screen/g11rr/g11rr",
  "options": [
   "LCD · WLED · 1920 × 1080 · 300 nits · eDP 1.3 · Antireflet"
  ],
  "version": "Dell G11RR",
  "size": "14″"
 },
 "Dell Latitude 5450": {
  "source": "https://www.dell.com/support/manuals/hu-hu/latitude-14-5450-laptop/latitude-5450-owners-manual/kijelz%C5%91?guid=guid-e6d7ade4-919c-40d4-8ff7-2d71f9d47962&lang=hu-hu",
  "options": [
   "1920 × 1080 · IPS · 250 nits · 60 Hz · 45% NTSC · 600:1 · 157 ppp",
   "1920 × 1080 · IPS · 400 nits · 60 Hz · 100% sRGB · 1000:1 · 157 ppp",
   "1920 × 1080 · IPS · 300 nits · 60 Hz · 72% NTSC · 600:1 · 157 ppp"
  ],
  "size": "14″",
  "version": ""
 },
 "Dell Latitude 5455": {
  "source": "https://www.dell.com/support/manuals/it-it/latitude-14-5455-laptop/latitude-5455-owners-manual/display?guid=guid-9a84b60c-7490-4c29-bb19-1523eaee9f99&lang=it-it",
  "options": [
   "1920 × 1200 · IPS · 300 nits · 60 Hz / 48 Hz · 45% NTSC · 600:1 · 162 ppp"
  ],
  "size": "14″",
  "version": ""
 },
 "Dell Latitude 5511": {
  "source": "https://www.dell.com/support/manuals/no-no/latitude-15-5511-laptop/lati_5511_ss/skjerm?guid=guid-f5f85bfb-f032-4fd2-83ec-bcfcc72051df&lang=no-no",
  "options": [
   "1366 × 768 · WVA · 220 nits · 60 Hz · Non tactile · 45 % NTSC · 500:1 · 25 ms · 100 ppp",
   "1920 × 1080 · WVA · 220 nits · 60 Hz · Non tactile · 45 % NTSC · 700:1 · 25 ms · 141 ppp",
   "1920 × 1080 · WVA · 220 nits · 60 Hz · Tactile · 45 % NTSC · 700:1 · 35 ms · 141 ppp",
   "1920 × 1080 · WVA · 300 nits · 60 Hz · Non tactile · 72 % NTSC · 700:1 · 35 ms · 141 ppp"
  ],
  "size": "15,55″",
  "version": ""
 },
 "Dell Latitude 5520": {
  "source": "https://www.dell.com/en-gb/shop/parts/apd/dell-396-cm-156-lcd-notebook-screen/dhdp8/-?platformCode=latitude5520",
  "options": [
   "LCD · WLED · 1920 × 1080 · 250 nits · eDP 1.2 · Antireflet"
  ],
  "version": "Dell DHDP8",
  "size": "15,6″"
 },
 "Dell Latitude 5521": {
  "source": "https://www.dell.com/support/manuals/sv-se/latitude-15-5521-laptop/lati_5521_ss/bildsk%C3%A4rm?guid=guid-2c6d6b42-2c10-45e1-b6fa-ec8fca73c8ea&lang=sv-se",
  "options": [
   "1366 × 768 · 220 nits · 60 Hz · Non tactile · NTSC 45 % · 500:1 · 25 ms · 100 ppp",
   "1920 × 1080 · 250 nits · 60 Hz · Non tactile · NTSC 45 % · 700:1 · 25 ms · 141 ppp",
   "1920 × 1080 · 250 nits · 60 Hz · Tactile · NTSC 45 % · 700:1 · 35 ms · 141 ppp",
   "1920 × 1080 · 400 nits · 60 Hz · Non tactile · sRGB 100 % · 700:1 · 35 ms · 141 ppp",
   "3840 × 2160 · 400 nits · 60 Hz · Non tactile · sRGB 100 % · 800:1 · 35 ms · 140 ppp"
  ],
  "size": "15,55″",
  "version": ""
 },
 "Dell Latitude 5530": {
  "source": "https://www.dell.com/support/manuals/da-dk/latitude-15-5530-laptop/latitude_5530_ss/sk%C3%A6rm?guid=guid-21e770cd-8abf-40f0-975f-4f385401c22d&lang=da-dk",
  "options": [
   "1366 × 768 · TN · 220 nits · 60 Hz · Non tactile · 45 % NTSC · 500:1 · 25 ms · 100 ppp",
   "1920 × 1080 · WVA · 250 nits · 60 Hz · Non tactile · 45 % NTSC · 700:1 · 25 ms · 141 ppp",
   "1920 × 1080 · WVA · 250 nits · 60 Hz · Tactile · 45 % NTSC · 700:1 · 35 ms · 141 ppp",
   "1920 × 1080 · WVA · 400 nits · 60 Hz · Non tactile · 100 % sRGB · 700:1 · 35 ms · 141 ppp",
   "3840 × 2160 · WVA · 400 nits · 60 Hz · Non tactile · 100 % sRGB · 1000:1 · 35 ms · 283 ppp"
  ],
  "size": "15,55″",
  "version": ""
 },
 "Dell Latitude 5531": {
  "source": "https://www.dell.com/support/manuals/es-es/latitude-15-5531-laptop/lati-5531-setupandspecs/pantalla?guid=guid-4a282f37-85e0-44ba-aefc-06a35d4e267c&lang=es-mx",
  "options": [
   "1366 × 768 · TN · 220 nits · 60 Hz · Non tactile · NTSC del 45 % · 500:1 · 25 ms · 100 ppp",
   "1920 × 1080 · WVA · 250 nits · 60 Hz · Non tactile · NTSC del 45 % · 700:1 · 25 ms · 141 ppp",
   "1920 × 1080 · WVA · 250 nits · 60 Hz · Tactile · NTSC del 45 % · 700:1 · 35 ms · 141 ppp",
   "1920 × 1080 · WVA · 400 nits · 60 Hz · Non tactile · sRGB del 100 % · 700:1 · 35 ms · 141 ppp",
   "3840 × 2160 · WVA · 400 nits · 60 Hz · Non tactile · sRGB del 100 % · 1000:1 · 35 ms · 283 ppp"
  ],
  "size": "15,55″",
  "version": ""
 },
 "Dell Latitude 5540": {
  "source": "https://www.dell.com/en-my/shop/parts/apd/dell-396-cm-156-lcd-notebook-screen/cwfdg/-",
  "options": [
   "LCD · WLED · 1920 × 1080 · 250 nits · eDP 1.2 · Antireflet"
  ],
  "version": "Dell CWFDG",
  "size": "15,6″"
 },
 "Dell Latitude 5550": {
  "source": "https://www.dell.com/support/manuals/hu-hu/latitude-15-5550-laptop/latitude-5550-owners-manual/kijelz%C5%91?guid=guid-5579fc11-9b22-44fa-ba0d-ae67ba34e9f8&lang=hu-hu",
  "options": [
   "1920 × 1080 · IPS · 250 nits · 60 Hz · 45% NTSC · 700:1 · 141 ppp",
   "1920 × 1080 · IPS · 400 nits · 60 Hz · 100% sRGB · 800:1 · 141 ppp"
  ],
  "size": "15,6″",
  "version": ""
 },
 "Dell Latitude 7300": {
  "source": "https://www.dell.com/support/manuals/fr-fr/latitude-13-7300-laptop/lat7300_setup_specifications/affichage?guid=guid-daa34f40-d66a-449e-85d4-f532012a39d9",
  "options": [
   "1920 × 1080 · 1366 × 768"
  ],
  "version": "",
  "size": "13,3″"
 },
 "Dell Latitude 7320": {
  "source": "https://www.dell.com/support/manuals/da-dk/latitude-13-7320-2-in-1-laptop/latitude_7320_specs/sk%C3%A6rm?guid=guid-a4678676-4d41-4cad-a86e-1e48b01d695c&lang=da-dk",
  "options": [
   "1920 × 1080 · 250 nits · 60 Hz · Non tactile · 800:1 · 35 ms · 166 ppp",
   "1920 × 1080 · 400 nits · 60 Hz · Non tactile · 1000:1 · 35 ms · 166 ppp",
   "1920 × 1080 · 300 nits · 60 Hz · Tactile · 500:1 · 35 ms · 166 ppp",
   "1920 × 1080 · 300 nits · 60 Hz · Tactile · 600:1 · 35 ms · 166 ppp",
   "1920 × 1080 · 300 nits · 60 Hz · Tactile · 1000:1 · 35 ms · 166 ppp"
  ],
  "size": "13,3″",
  "version": ""
 },
 "Dell Latitude 7330": {
  "source": "https://www.dell.com/support/manuals/fr-gf/latitude-13-7330-2-in-1-laptop/lat-7330_sg-specs/%C3%A9cran?guid=guid-5e3b8670-2651-41a5-b9f4-6a1ec8c601c7&lang=fr-fr",
  "options": [
   "1920 × 1080 · WVA · 250 nits · 60 Hz · 45 % NTSC · 800:1 · 35 ms",
   "1920 × 1080 · WVA · 400 nits · 60 Hz · 100 % sRVB · 1000:1 · 35 ms",
   "1920 × 1080 · WVA · 300 nits · 60 Hz · 72 % NTSC · 700:1 · 35 ms",
   "1920 × 1080 · WVA · 400 nits · 60 Hz · 100 % sRVB · 600:1 · 35 ms",
   "1920 × 1080 · WVA · 270 nits · 60 Hz · 100 % sRVB · 1000:1 · 35 ms"
  ],
  "size": "13,3″",
  "version": ""
 },
 "Dell Latitude 7340": {
  "source": "https://www.dell.com/support/manuals/zh-tw/latitude-13-7340-2-in-1-laptop/lati_7340_setupspecs/%E9%A1%AF%E7%A4%BA%E5%99%A8?guid=guid-26c53099-b0c1-4576-8a59-ed18f006f455&lang=zh-hk",
  "options": [
   "1920 × 1200 · WVA · IPS · 250 nits · 60 Hz · Non tactile · 45% NTSC · 600:1 · 35 ms",
   "1920 × 1200 · WVA · IPS · 300 nits · 60 Hz · Tactile · 72% NTSC · 700:1 · 35 ms",
   "1920 × 1200 · WVA · IPS · 400 nits · 60 Hz · Non tactile · 100% sRGB · 1000:1 · 35 ms",
   "2560 × 1600 · WVA · IPS · 500 nits · 60 Hz · Tactile · 100% sRGB · 1200:1 · 35 ms"
  ],
  "size": "13,3″",
  "version": ""
 },
 "Dell Latitude 7350": {
  "source": "https://www.dell.com/support/manuals/es-es/latitude-13-7350-2-in-1-laptop/lati_7350_om/pantalla?guid=guid-26c53099-b0c1-4576-8a59-ed18f006f455&lang=es-mx",
  "options": [
   "1920 × 1200 · 250 nits · 60 Hz · Non tactile · NTSC del 45 % · 600:1 · 35 ms",
   "1920 × 1200 · 300 nits · 60 Hz · Tactile · NTSC del 72 % · 700:1 · 35 ms",
   "1920 × 1200 · 400 nits · 60 Hz · Non tactile · sRGB del 100 % · 1000:1 · 35 ms",
   "2560 × 1600 · 500 nits · 60 Hz · Tactile · sRGB del 100 % · 1200:1 · 35 ms"
  ],
  "size": "13,3″",
  "version": ""
 },
 "Dell Latitude 7410": {
  "source": "https://www.dell.com/support/manuals/fi-fi/latitude-14-7410-2-in-1-laptop/lati_7410_ss/N%C3%A4ytt%C3%B6?guid=guid-76eb18d1-962d-4c99-b394-a1a1513b3c28&lang=fi-fi",
  "options": [
   "1366 × 768 · 60 Hz",
   "1920 × 1080 · 60 Hz",
   "3840 × 2160 · 60 Hz"
  ],
  "size": "14″",
  "version": ""
 },
 "Dell Latitude 7420": {
  "source": "https://www.dell.com/en-us/shop/parts/apd/dell-140-fhd-touch-anti-glare-lcd-with-camera-for-latitude-7420-2-in-1/7d60m/7d60m",
  "options": [
   "LCD · WLED · 1920 × 1080 · eDP 1.3 · Antireflet"
  ],
  "version": "Dell 7D60M · 2-en-1",
  "size": "14″"
 },
 "Dell Latitude 7430": {
  "size": "14″",
  "version": "",
  "common": "WVA · 60 Hz",
  "options": [
   "Portable · FHD · 250 nits · non tactile",
   "Portable · FHD · 400 nits · non tactile · SLP",
   "Portable · FHD · 300 nits · tactile",
   "Portable · FHD · 300 nits · tactile SafeScreen",
   "Portable · UHD 3840 × 2160 · 400 nits · non tactile",
   "2-en-1 · FHD · 300 nits · tactile · Gorilla Glass 6 DXC"
  ],
  "source": "https://www.dell.com/support/manuals/fr-be/latitude-14-7430-2-in-1-laptop/lat-7430_sg-specs/display?guid=guid-04baa64c-b129-4ad6-a6d7-fa1535101096&lang=en-us"
 },
 "Dell Latitude 7440": {
  "source": "https://www.dell.com/en-gb/shop/parts/apd/dell-356-cm-14-lcd-notebook-screen/3t9gn/3t9gn",
  "options": [
   "LCD · WLED · 1920 × 1200"
  ],
  "version": "Dell 3T9GN",
  "size": "14″"
 },
 "Dell Latitude 7450": {
  "source": "https://www.dell.com/support/manuals/no-no/latitude-14-7450-2-in-1-laptop/latitude_7450_om/skjerm?guid=guid-59d80aed-1147-444f-a1a5-336aaa3ae5c9&lang=no-no",
  "options": [
   "1920 × 1200 · 250 nits · 60 Hz · Non tactile · 45 % NTSC · 800:1 · 35 ms",
   "1920 × 1200 · 300 nits · 60 Hz · Tactile · 72 % NTSC · 800:1 · 35 ms",
   "1920 × 1200 · 400 nits · 60 Hz · Non tactile · 100 % sRGB · 1200:1 · 35 ms",
   "2560 × 1600 · 400 nits · 60 Hz · Tactile · 100 % sRGB · 1200:1 · 35 ms",
   "1920 × 1200 · 300 nits · 60 Hz · Tactile · 100 % sRGB · 1200:1 · 35 ms"
  ],
  "size": "14″",
  "version": ""
 },
 "Dell Latitude 7455": {
  "source": "https://www.dell.com/support/manuals/no-no/latitude-14-7455-laptop/latitude-7455-owners-manual/skjerm?guid=guid-9a84b60c-7490-4c29-bb19-1523eaee9f99&lang=no-no",
  "options": [
   "2560 × 1600 · IPS · 400 nits · 60 Hz / 48 Hz · Tactile · 100 % sRGB · 1000:1"
  ],
  "size": "14″",
  "version": ""
 },
 "Dell Latitude 7520": {
  "source": "https://www.dell.com/support/manuals/it-it/latitude-15-7520-laptop/lati7520_ss/display?guid=guid-d8105ebb-3394-4c59-b442-23a146b1e540&lang=it-it",
  "options": [
   "1920 × 1080 · WVA · 250 nits · 60 Hz · NTSC 45% · 700:1 · 141 ppp",
   "1920 × 1080 · IPS · WVA · 400 nits · 60 Hz · sRGB 100% · 700:1 · 25 ms · 141 ppp",
   "1920 × 1080 · WVA · 250 nits · 60 Hz · NTSC 45% · 700:1 · 25 ms · 141 ppp",
   "3840 × 2160 · IPS · WVA · 400 nits · 60 Hz · sRGB 100% · 1000:1 · 19 ms · 283 ppp"
  ],
  "size": "15,6″",
  "version": ""
 },
 "Dell Latitude 7530": {
  "size": "15,6″",
  "options": [
   "1920 × 1080 · Antireflet · Non tactile · 250 nits · 45 % NTSC",
   "1920 × 1080 · Antireflet · Non tactile · 400 nits · 100 % sRGB"
  ],
  "version": "",
  "source": "https://www.dell.com/zh-tw/shop/dell-/latitude-7530-/spd/latitude-15-7530-laptop"
 },
 "Dell Latitude 7640": {
  "size": "16″",
  "options": [
   "1920 × 1200 · WVA/IPS · 60 Hz · Antireflet · 250 nits · Non tactile · 45 % NTSC",
   "1920 × 1200 · WVA/IPS · 60 Hz · Antireflet · 300 nits · Tactile · 72 % NTSC"
  ],
  "version": "",
  "source": "https://www.dell.com/pt-br/shop/notebook-latitude-7640/notebook-latitude-7640/spd/latitude-16-7640-laptop"
 },
 "Dell Latitude 7650": {
  "source": "https://www.dell.com/support/manuals/de-de/latitude-16-7650-laptop/latitude_7650_om/display?guid=guid-7dcffb08-2dc2-4878-a1dd-7a4120ad81a0&lang=de-de",
  "options": [
   "1920 × 1200 · IPS · 250 nits · 60 Hz · Non tactile · 45 % NTSC · 800:1 · 35 ms"
  ],
  "size": "16″",
  "version": ""
 },
 "Dell Latitude 9330": {
  "source": "https://www.dell.com/support/manuals/tr-tr/latitude-13-9330-laptop/latitude_9330_notebook_ss/ekran?guid=guid-9a84b60c-7490-4c29-bb19-1523eaee9f99&lang=tr-tr",
  "options": [
   "2560 × 1600 · WVA · 500 nits · 60 Hz · Tactile · sRGB %100 tipik · 1200:1 · 35 ms · 227 ppp"
  ],
  "size": "13,3″",
  "version": ""
 },
 "Dell Latitude 9410": {
  "size": "14″",
  "options": [
   "1920 × 1080 · 60 Hz · Tactile · Antireflet · Gorilla Glass 5"
  ],
  "version": "2-en-1",
  "source": "https://www.dell.com/pt-br/shop/povw/latitude-14-9410-2-in-1-laptop"
 },
 "Dell Latitude 9420": {
  "source": "https://www.dell.com/support/manuals/ja-jp/latitude-14-9420-2-in-1-laptop/latitude_9420_setupspecs/%E3%83%87%E3%82%A3%E3%82%B9%E3%83%97%E3%83%AC%E3%82%A4?guid=guid-736a76a7-82f7-4690-a5d6-b378562befa3&lang=ja-jp",
  "options": [
   "1920 × 1200 · 500 nits · 60 Hz · Non tactile · sRGB 100% · 161 ppp",
   "2560 × 1600 · 500 nits · 60 Hz · Tactile · sRGB 100% · 216 ppp"
  ],
  "size": "14″",
  "version": ""
 },
 "Dell Latitude 9430": {
  "source": "https://www.dell.com/support/manuals/fr-ca/latitude-14-9430-laptop/lati-9430-setup-and-specs/%C3%A9cran?guid=guid-73e1ca36-2dcd-41d4-b0bd-abbae75a1deb&lang=fr-fr",
  "options": [
   "1920 × 1200 · 500 nits · 60 Hz · Non tactile · 35 ms",
   "2560 × 1600 · 500 nits · 60 Hz · Tactile · 35 ms"
  ],
  "size": "14″",
  "version": ""
 },
 "Dell Latitude 9440": {
  "source": "https://www.dell.com/support/manuals/zh-hk/latitude-14-9440-2-in-1-laptop/latitude_9440_2-in-1_ss/%E9%A1%AF%E7%A4%BA%E5%99%A8?guid=guid-678acf5d-2207-4e52-9d2d-28cdd6130e35&lang=zh-hk",
  "options": [
   "2560 × 1600 · IPS · 500 nits · 60 Hz · Tactile · sRGB 100% · 35 ms · 216 ppp"
  ],
  "size": "14″",
  "version": ""
 },
 "Dell Latitude 9510": {
  "size": "15″",
  "version": "",
  "common": "WVA · 60 Hz",
  "options": [
   "1920 × 1080 · 400 nits · non tactile",
   "1920 × 1080 · 400 nits · tactile"
  ],
  "source": "https://www.dell.com/support/manuals/fr-be/latitude-15-9510-2-in-1-laptop/9510_ss/display?guid=guid-b03bff3d-55b9-4a81-8af0-0308b7b8368d&lang=en-us"
 },
 "Dell Latitude 9520": {
  "source": "https://www.dell.com/support/manuals/nl-be/latitude-15-9520-2-in-1-laptop/latitude_9520_setupspecs/beeldscherm?guid=guid-ef867793-c660-47a9-b1df-ae761dbbda60&lang=nl-nl",
  "options": [
   "1920 × 1080 · WVA · 400 nits · 60 Hz · Non tactile · sRGB 100% · 1200:1 · 35 ms · 147 ppp",
   "1920 × 1080 · WVA · 400 nits · 60 Hz · Tactile · sRGB 100% · 1200:1 · 35 ms · 147 ppp",
   "3840 × 2160 · WVA · 500 nits · 60 Hz · Non tactile · sRGB 100% · 1200:1 · 35 ms · 282 ppp"
  ],
  "size": "15″",
  "version": ""
 },
 "Dell Precision 3470": {
  "source": "https://www.dell.com/support/manuals/es-mx/precision-14-3470-laptop/prec-3470-setupspecs/pantalla?guid=guid-5579fc11-9b22-44fa-ba0d-ae67ba34e9f8&lang=es-mx",
  "options": [
   "1920 × 1080 · WVA · 250 nits · 60 Hz · Non tactile · NTSC del 45 % · 600:1 · 35 ms · 157 ppp",
   "1920 × 1080 · WVA · 300 nits · 60 Hz · Tactile · 72 % NTSC · 600:1 · 35 ms · 157 ppp",
   "1920 × 1080 · WVA · 400 nits · 60 Hz · Non tactile · SRGB del 100 % · 1000:1 · 35 ms · 157 ppp"
  ],
  "size": "14″",
  "version": ""
 },
 "Dell Precision 3480": {
  "source": "https://www.dell.com/support/manuals/es-gt/precision-14-3480-laptop/precision-3480-owners-manual/pantalla?guid=guid-5579fc11-9b22-44fa-ba0d-ae67ba34e9f8&lang=es-mx",
  "options": [
   "1920 × 1080 · IPS · 250 nits · 60 Hz · Non tactile · NTSC del 45 % (típica) · 600:1 · 35 ms · 157 ppp",
   "1920 × 1080 · IPS · 300 nits · 60 Hz · Tactile · NTSC del 72 % (típica) · 600:1 · 35 ms · 157 ppp",
   "1920 × 1080 · IPS · 400 nits · 60 Hz · Non tactile · sRGB del 100 % (típica) · 1000:1 · 35 ms · 157 ppp"
  ],
  "size": "14″",
  "version": ""
 },
 "Dell Precision 3490": {
  "source": "https://www.dell.com/support/manuals/de-de/precision-14-3490-laptop/precision-3490-owners-manual/display?guid=guid-e6d7ade4-919c-40d4-8ff7-2d71f9d47962&lang=de-de",
  "options": [
   "1920 × 1080 · IPS · 60 Hz · Tactile · 45 % NTSC · 600:1 · 157 ppp",
   "1920 × 1080 · IPS · 60 Hz · Non tactile · 100 % sRGB · 000:1 · 157 ppp",
   "1920 × 1080 · IPS · 300 nits · 60 Hz · Non tactile · 72 % NTSC · 600:1 · 157 ppp"
  ],
  "size": "14″",
  "version": ""
 },
 "Dell Precision 3551": {
  "source": "https://www.dell.com/en-gb/shop/parts/apd/dell-396-cm-156-lcd-notebook-screen/7c1ry/-?platformCode=latitude5510",
  "options": [
   "LCD · WLED · 220 nits · eDP 1.2 · Antireflet"
  ],
  "version": "Dell 7C1RY",
  "size": "15,6″"
 },
 "Dell Precision 3560": {
  "source": "https://www.dell.com/support/manuals/fr-fr/precision-15-3560-laptop/precision_3560_ss/%C3%A9cran?guid=guid-8bb67858-44c2-425c-88ba-5e1fbc6cb67c&lang=fr-fr",
  "options": [
   "1366 × 768 · TN · 220 nits · 60 Hz · Non tactile · NTSC 45 % · 500:1 · 25 ms",
   "1920 × 1080 · WVA · 250 nits · 60 Hz · Tactile · NTSC 45 % · 700:1 · 25 ms",
   "1920 × 1080 · WVA · 250 nits · 60 Hz · Non tactile · NTSC 45 % · 700:1 · 25 ms",
   "1920 × 1080 · WVA · 400 nits · 60 Hz · Non tactile · sRVB 100 % · 700:1 · 25 ms",
   "3840 × 2160 · WVA · 400 nits · 60 Hz · Non tactile · sRVB 100 % · 1000:1 · 19 ms"
  ],
  "size": "15,6″",
  "version": ""
 },
 "Dell Precision 3561": {
  "source": "https://www.dell.com/support/manuals/pt-pt/precision-15-3561-laptop/prec_3561_ss/ecr%C3%A3?guid=guid-2c6d6b42-2c10-45e1-b6fa-ec8fca73c8ea&lang=pt-pt",
  "options": [
   "1366 × 768 · WVA · 60 Hz",
   "1920 × 1080 · WVA · 60 Hz",
   "3840 × 2160 · WVA · 60 Hz"
  ],
  "size": "15,55″",
  "version": ""
 },
 "Dell Precision 3570": {
  "source": "https://www.dell.com/support/manuals/fr-re/precision-15-3570-laptop/precision_3570_ss/%C3%A9cran?guid=guid-21e770cd-8abf-40f0-975f-4f385401c22d&lang=fr-fr",
  "options": [
   "1366 × 768 · TN · 220 nits · 60 Hz · Non tactile · 45 % NTSC · 500:1 · 25 ms",
   "1920 × 1080 · WVA · 250 nits · 60 Hz · Non tactile · 45 % NTSC · 700:1 · 25 ms",
   "1920 × 1080 · WVA · 250 nits · 60 Hz · Tactile · 45 % NTSC · 700:1 · 35 ms",
   "1920 × 1080 · WVA · 400 nits · 60 Hz · Non tactile · 100 % sRVB · 700:1 · 35 ms",
   "3840 × 2160 · WVA · 400 nits · 60 Hz · Non tactile · 100 % sRVB · 1000:1 · 35 ms"
  ],
  "size": "15,55″",
  "version": ""
 },
 "Dell Precision 3571": {
  "size": "15,6″",
  "options": [
   "1366 × 768 · WLED · 60 Hz · Non tactile · Mat · 220 nits · 45 % NTSC",
   "1920 × 1080 · WLED · 60 Hz · Non tactile · Mat · 400 nits · 100 % sRGB"
  ],
  "version": "",
  "source": "https://www.dell.com/en-us/shop/dell-laptops/precision-3571-workstation/spd/precision-15-3571-laptop?msockid=3fab5f775c5068b334b149fb5d9b69a8"
 },
 "Dell Precision 3580": {
  "source": "https://www.dell.com/support/manuals/es-gd/precision-15-3580-laptop/precision-3580-owners-manual/pantalla?guid=guid-ae11102a-93ee-4a21-9b13-c22a08e2f9e4&lang=es-mx",
  "options": [
   "1920 × 1080 · IPS · 250 nits · 60 Hz · Non tactile · NTSC del 45 % · 700:1 · 35 ms",
   "1920 × 1080 · IPS · 250 nits · 60 Hz · Tactile · NTSC del 45 % · 700:1 · 35 ms",
   "1920 × 1080 · IPS · 400 nits · 60 Hz · Non tactile · sRGB del 100 % · 800:1 · 35 ms"
  ],
  "size": "15,6″",
  "version": ""
 },
 "Dell Precision 3581": {
  "source": "https://www.dell.com/support/manuals/es-cr/precision-15-3581-laptop/precision-3581-owners-manual/pantalla?guid=guid-ae11102a-93ee-4a21-9b13-c22a08e2f9e4&lang=es-mx",
  "options": [
   "1920 × 1080 · IPS · 250 nits · 60 Hz · Non tactile · NTSC del 45 % · 700:1 · 35 ms",
   "1920 × 1080 · IPS · 250 nits · 60 Hz · Tactile · NTSC del 45 % · 700:1 · 35 ms",
   "1920 × 1080 · IPS · 400 nits · 60 Hz · Non tactile · sRGB del 100 % · 800:1 · 35 ms"
  ],
  "size": "15,6″",
  "version": ""
 },
 "Dell Precision 3590": {
  "source": "https://www.dell.com/support/manuals/fr-ls/precision-15-3590-laptop/precision-3590-owners-manual/%C3%A9cran?guid=guid-5579fc11-9b22-44fa-ba0d-ae67ba34e9f8&lang=fr-fr",
  "options": [
   "1920 × 1080 · IPS · 250 nits · 60 Hz · Non tactile · 45 % NTSC",
   "1920 × 1080 · IPS · 250 nits · 60 Hz · Tactile · 45 % NTSC",
   "1920 × 1080 · IPS · 400 nits · 60 Hz · Non tactile · 100 % sRVB"
  ],
  "size": "15,6″",
  "version": ""
 },
 "Dell Precision 3591": {
  "size": "15,6″",
  "options": [
   "1920 × 1080 · 60 Hz · 250 nits · Non tactile"
  ],
  "version": "",
  "source": "https://www.dell.com/en-us/shop/dell-laptops/new-precision-3591-workstation/spd/precision-15-3591-laptop/s109p3591usvp"
 },
 "Dell Precision 5470": {
  "size": "",
  "options": [
   "Jusqu’à QHD+ · 500 nits · ComfortView Plus"
  ],
  "version": "",
  "source": "https://i.dell.com/sites/csdocuments/App-Merchandizing_Documents/ja/jp/Dell_Precision_5470-spec-sheet_JP_220405.pdf#page=2"
 },
 "Dell Precision 5480": {
  "source": "https://www.dell.com/support/manuals/de-de/precision-14-5480-laptop/precision-5480-setup-and-specifications/display?guid=guid-73e1ca36-2dcd-41d4-b0bd-abbae75a1deb&lang=de-de",
  "options": [
   "1920 × 1200 · WVA · 500 nits · 60 Hz · Non tactile · 100 % sRGB · 000:1 · 35 ms",
   "2560 × 1600 · WVA · WLED · 500 nits · 60 Hz · Tactile · 100 % sRGB · 000:1 · 35 ms"
  ],
  "size": "14″",
  "version": ""
 },
 "Dell Precision 5490": {
  "size": "14″",
  "options": [
   "2560 × 1600 · WLED · 60 Hz · 500 nits · 100 % sRGB · Tactile",
   "1920 × 1200 · WLED · 60 Hz · 500 nits · 100 % sRGB · Non tactile"
  ],
  "version": "Dell Outlet",
  "source": "https://outlet.us.dell.com/GDOOnline/Online/InventorySearch?c=us&l=en&pFilter=eyJGYW1pbHlOYW1lIjpbIjI4OTc1Il19&term=Precision+14%E2%80%9D+5000+%285490%29"
 },
 "Dell Precision 5560": {
  "size": "",
  "options": [
   "1920 × 1200 · WVA · Non tactile",
   "3840 × 2400 · WVA · Tactile"
  ],
  "version": "",
  "source": "https://downloads.dell.com/topicspdf/precision-15-5560-laptop_Owners-Manual_en-us.pdf#page=18"
 },
 "Dell Precision 5570": {
  "source": "https://www.dell.com/support/manuals/zh-hk/precision-15-5570-laptop/precision-5570-setup-and-specifications/%E9%A1%AF%E7%A4%BA%E5%99%A8?guid=guid-73e1ca36-2dcd-41d4-b0bd-abbae75a1deb&lang=zh-hk",
  "options": [
   "1920 × 1200 · WVA · 500 nits · 60 Hz · Non tactile · sRGB 100% · 1650:1 · 35 ms · 145 ppp",
   "3840 × 2400 · WVA · 500 nits · 60 Hz · 100% Adobe RGB，94% DCI-P3 · 1600:1 · 290 ppp"
  ],
  "size": "15,6″",
  "version": ""
 },
 "Dell Precision 5680": {
  "source": "https://www.dell.com/en-gb/shop/parts/apd/dell-406-cm-16-lcd-notebook-screen/wh41r/wh41r",
  "options": [
   "LCD · WLED · Full HD"
  ],
  "version": "Dell WH41R",
  "size": "16″"
 },
 "Dell Precision 5690": {
  "source": "https://www.dell.com/en-hk/shop/parts/apd/dell-406-cm-16-lcd-notebook-screen/hcnxm/hcnxm",
  "options": [
   "LCD · WLED · 1920 × 1200 · 500 nits · eDP 1.4 · Antireflet"
  ],
  "version": "Dell HCNXM",
  "size": "16″"
 },
 "Dell Precision 5760": {
  "source": "https://www.dell.com/support/manuals/de-ch/precision-17-5760-laptop/precision-5760-setup-and-specifications/display?guid=guid-d8efe957-69be-44f4-bc85-4246e870bb27&lang=de-de",
  "options": [
   "1920 × 1200 · WVA · 500 nits · 60 Hz · Non tactile · 100 % sRGB (Minimum) · 1650:1 · 35 ms · 133 ppp",
   "3840 × 2400 · WVA · 500 nits · 60 Hz · Tactile · 1600:1 · 35 ms · 266 ppp"
  ],
  "size": "17″",
  "version": ""
 },
 "Dell Precision 5770": {
  "source": "https://www.dell.com/support/manuals/ja-jp/precision-17-5770-laptop/precision-5770-laptop-ss/%E3%83%87%E3%82%A3%E3%82%B9%E3%83%97%E3%83%AC%E3%82%A4?guid=guid-73e1ca36-2dcd-41d4-b0bd-abbae75a1deb&lang=ja-jp",
  "options": [
   "1920 × 1200 · WVA · 500 nits · 60 Hz · Non tactile · sRGB 100%最小 · 1650:1 · 133 ppp",
   "3840 × 2400 · WVA · 500 nits · 60 Hz · Adobe 100%最小、DCI-P3 99%標準、95%最小 · 1600:1 · 266 ppp"
  ],
  "size": "17″",
  "version": ""
 },
 "Dell Precision 7550": {
  "source": "https://www.dell.com/support/manuals/zh-hk/precision-15-7550-laptop/precision_7550_specs/%E9%A1%AF%E7%A4%BA%E5%99%A8?guid=guid-7790670c-a37d-40ca-95ec-55a9df30f72f&lang=zh-hk",
  "options": [
   "1920 × 1080 · WVA · 220 nits · 60 Hz · Non tactile · 45% NTSC · 35 ms · 141 ppp",
   "1920 × 1080 · WVA · 500 nits · 60 Hz · Non tactile · 100% DCIP3 · 35 ms · 141 ppp",
   "1920 × 1080 · WVA · 500 nits · 60 Hz · Tactile · 100% DCIP3 · 35 ms · 141 ppp",
   "3840 × 2160 · 500 nits · 60 Hz · Non tactile · 100% Adobe · 1500:1 · 35 ms · 282 ppp",
   "3840 × 2160 · 600 nits · Non tactile · 100% Adobe · 6000:1 · 282 ppp"
  ],
  "size": "15,55″",
  "version": ""
 },
 "Dell Precision 7560": {
  "source": "https://www.dell.com/support/manuals/it-it/precision-15-7560-laptop/precision_7560_specs/display?guid=guid-26c53099-b0c1-4576-8a59-ed18f006f455",
  "options": [
   "1920 × 1080 · WVA · 220 nits · 60 Hz · NTSC 45% · 600:1 · 35 ms",
   "1920 × 1080 · WVA · WLED · 500 nits · 60 Hz · 100% DCIP3 · 35 ms",
   "3840 × 2160 · 600 nits · 60 Hz · 100% Adobe · 6000:1 · 35 ms · 282 ppp"
  ],
  "size": "15,55″",
  "version": ""
 },
 "Dell Precision 7670": {
  "source": "https://www.dell.com/support/manuals/fr-fr/precision-16-7670-laptop/precision_7670_ss/%C3%A9cran?guid=guid-5579fc11-9b22-44fa-ba0d-ae67ba34e9f8",
  "options": [
   "1920 × 1200 · WVA · 250 nits · 60 Hz · Non tactile · 45 % NTSC · 1000:1 · 35 ms",
   "1920 × 1200 · WVA · WLED · 500 nits · 60 Hz · Non tactile · DCIP3 99 % · 35 ms",
   "3840 × 2400 · WVA · OLED · 400 nits · 60 Hz · Tactile · 100 % DCIP3 · 35 ms"
  ],
  "size": "16″",
  "version": ""
 },
 "Dell Precision 7680": {
  "source": "https://www.dell.com/support/manuals/hu-hu/precision-16-7680-laptop/precision_7680_ss/kijelz%C5%91?guid=guid-5579fc11-9b22-44fa-ba0d-ae67ba34e9f8&lang=hu-hu",
  "options": [
   "1920 × 1200 · 250 nits · 60 Hz · 45% NTSC · 1000:1 · 35 ms · 142 ppp",
   "1920 × 1200 · 500 nits · 60 Hz · 100% DCIP3 · 1300:1 · 35 ms · 142 ppp",
   "3840 × 2400 · 400 nits · 60 Hz · 100% DCIP3 · 1 ms · 283 ppp"
  ],
  "size": "16″",
  "version": ""
 },
 "Dell Precision 7750": {
  "source": "https://www.dell.com/support/manuals/pt-pt/precision-17-7750-laptop/precision_7750_specs/ecr%C3%A3?guid=guid-5579fc11-9b22-44fa-ba0d-ae67ba34e9f8&lang=pt-pt",
  "options": [
   "1920 × 1080 · WVA · 220 nits · 60 Hz · NTSC 45% · 35 ms",
   "1920 × 1080 · WVA · 500 nits · 60 Hz · 100% DCIP3 · 35 ms",
   "3840 × 2160 · WVA · 500 nits · 60 Hz · 100% Adobe · 35 ms"
  ],
  "size": "17,3″",
  "version": ""
 },
 "Dell Precision 7760": {
  "source": "https://www.dell.com/support/manuals/zh-tw/precision-17-7760-laptop/precision_7760_specs/%E9%A1%AF%E7%A4%BA%E5%99%A8?guid=guid-5579fc11-9b22-44fa-ba0d-ae67ba34e9f8&lang=zh-hk",
  "options": [
   "1920 × 1080 · WVA · 220 nits · 60 Hz · Non tactile · 45% NTSC · 600:1 · 35 ms",
   "1920 × 1080 · WVA · WLED · 500 nits · 60 Hz · Non tactile · 100% DCIP3 · 600:1 · 35 ms",
   "3840 × 2160 · WVA · WLED · 500 nits · 120 Hz · Non tactile · 100% Adobe · 1200:1 · 35 ms"
  ],
  "size": "17,3″",
  "version": ""
 },
 "Dell Precision 7770": {
  "source": "https://www.dell.com/support/manuals/de-de/precision-17-7770-laptop/precision_7770_ss/display?guid=guid-73e1ca36-2dcd-41d4-b0bd-abbae75a1deb&lang=de-de",
  "options": [
   "1920 × 1080 · WVA · 500 nits · 60 Hz · Non tactile · 35 ms · 127 ppp",
   "3840 × 2160 · WVA · WLED · 500 nits · 120 Hz · Non tactile · 35 ms · 255 ppp"
  ],
  "size": "17,3″",
  "version": ""
 },
 "Dell Precision 7780": {
  "source": "https://www.dell.com/support/manuals/cs-cz/precision-17-7780-laptop/precision_7780_ss/displej?guid=guid-73e1ca36-2dcd-41d4-b0bd-abbae75a1deb&lang=cs-cz",
  "options": [
   "1920 × 1080 · WVA · 500 nits · 60 Hz · Non tactile · 35 ms · 127 ppp",
   "3840 × 2160 · WVA · WLED · 500 nits · 120 Hz · Non tactile · 35 ms · 255 ppp"
  ],
  "size": "17,3″",
  "version": ""
 },
 "HP EliteBook 735 G5": {
  "size": "13,3″",
  "options": [
   "1920 × 1080 · IPS · LED · Mat · 220 nits · 45 % sRGB"
  ],
  "version": "",
  "source": "https://www.hp.com/us-en/shop/pdp/hp-elitebook-735-g5-notebook-pc"
 },
 "HP EliteBook 735 G6": {
  "size": "13,3″",
  "options": [
   "1920 × 1080 · eDP · 250 nits",
   "1920 × 1080 · eDP + PSR · 400 ou 1000 nits"
  ],
  "version": "",
  "source": "https://kaas.hpcloud.hp.com/pdf-public/pdf_12667684_en-US-1.pdf#page=101"
 },
 "HP EliteBook 830 G5": {
  "size": "13,3″",
  "options": [
   "1920 × 1080 · IPS · LED · Mat · 300 nits · 72 % sRGB · Sure View"
  ],
  "version": "",
  "source": "https://www.hp.com/us-en/shop/pdp/hp-elitebook-830-g5-notebook-pc"
 },
 "HP EliteBook 836 G5": {
  "size": "13,3″",
  "options": [
   "1920 × 1080 · eDP · 220, 300 ou 400 nits"
  ],
  "version": "",
  "source": "https://h10032.www1.hp.com/ctg/Manual/c06189588.pdf#page=107"
 },
 "HP EliteBook 840 G5": {
  "size": "14″",
  "options": [
   "1920 × 1080 · IPS · LED · Mat · 220 nits · 45 % sRGB"
  ],
  "version": "3YH14UC",
  "source": "https://support.hp.com/us-en/product/product-specs/hp-elitebook-840-g5-notebook-pc/model/18491275?sku=3YH14UC"
 },
 "HP EliteBook 840 G6": {
  "size": "14″",
  "options": [
   "1920 × 1080 · IPS · Mat · 250 nits · 45 % NTSC"
  ],
  "version": "7KK40UT",
  "source": "https://support.hp.com/us-en/product/product-specs/hp-elitebook-840-g6-notebook-pc/model/26609801?sku=7KK40UT"
 },
 "HP EliteBook 840r G4": {
  "size": "14″",
  "options": [
   "1366 × 768 ou 1920 × 1080 · 220 nits · eDP"
  ],
  "version": "",
  "source": "https://kaas.hpcloud.hp.com/pdf-public/pdf_13014294_en-US-1.pdf#page=95"
 },
 "HP EliteBook 846 G5": {
  "size": "14″",
  "options": [
   "1920 × 1080 · 700 nits · eDP + PSR"
  ],
  "version": "",
  "source": "https://kaas.hpcloud.hp.com/pdf-public/pdf_13037776_en-US-1.pdf#page=104"
 },
 "HP EliteBook 846 G6": {
  "size": "14″",
  "options": [
   "FHD · eDP · 250 nits",
   "FHD · eDP + PSR · 400 ou 950 nits",
   "UHD · 400 nits"
  ],
  "version": "",
  "source": "https://kaas.hpcloud.hp.com/pdf-public/pdf_12664225_en-US-1.pdf#page=105"
 },
 "HP EliteBook 846r G4": {
  "source": "https://support.hp.com/us-en/product/product-specs/hp-elitebook-846r-g4-notebook-pc/19880030",
  "options": [],
  "version": ""
 },
 "HP EliteBook 850 G5": {
  "size": "15,6″",
  "options": [
   "1920 × 1080 · eDP · 220 nits",
   "1920 × 1080 · eDP + PSR · 400 ou 650 nits",
   "3840 × 2160 · 400 nits"
  ],
  "version": "",
  "source": "https://kaas.hpcloud.hp.com/pdf-public/pdf_13033518_en-US-1.pdf#page=108"
 },
 "HP EliteBook 850 G6": {
  "size": "15,6″",
  "options": [
   "1920 × 1080 · IPS · Tactile · Mat · 250 nits · 45 % NTSC"
  ],
  "version": "7YC64UP",
  "source": "https://support.hp.com/be-nl/product/product-specs/hp-elitebook-850-g6-notebook-pc/model/26609809?sku=7YC64UP"
 },
 "HP ProBook 430 G5": {
  "size": "13,3″",
  "options": [
   "1366 × 768 · TFT · LED · Mat · 16:9"
  ],
  "version": "Japon",
  "source": "https://jp.ext.hp.com/content/dam/jp-ext-hp-com/jp/ja/ec/lib/products/portables/specs/430g5_bto.pdf#page=1"
 },
 "HP ProBook 430 G6": {
  "size": "13,3″",
  "options": [
   "1366 × 768 ou 1920 × 1080 · 220 nits"
  ],
  "version": "",
  "source": "https://kaas.hpcloud.hp.com/pdf-public/pdf_13033581_en-US-1.pdf#page=104"
 },
 "HP ProBook 430 G7": {
  "source": "https://www.hp.com/au-en/laptops/business/probook-400/product-card/hp-probook-430-g7.html",
  "options": [
   "Full HD"
  ],
  "version": "",
  "size": "13,3″"
 },
 "HP ProBook 440 G5": {
  "source": "https://support.hp.com/emea_africa-en/product/product-specs/hp/17047134/",
  "options": [],
  "version": ""
 },
 "HP ProBook 440 G6": {
  "size": "14″",
  "options": [
   "1366 × 768 ou 1920 × 1080 · 220 nits · eDP"
  ],
  "version": "",
  "source": "https://kaas.hpcloud.hp.com/pdf-public/pdf_13033544_en-US-1.pdf#page=106"
 },
 "HP ProBook 440 G7": {
  "size": "14″",
  "options": [
   "1366 × 768 · 220 nits",
   "1920 × 1080 · 250 nits",
   "1920 × 1080 · Confidentialité · 1000 nits"
  ],
  "version": "",
  "source": "https://kaas.hpcloud.hp.com/pdf-public/pdf_12667846_en-US-1.pdf#page=96"
 },
 "HP ProBook 445 G6": {
  "size": "14″",
  "options": [
   "1920 × 1080 · IPS · LED · Mat · 220 nits · 67 % sRGB"
  ],
  "version": "",
  "source": "https://www.hp.com/us-en/shop/pdp/hp-probook-445-g6-notebook-pc-p-6kj22ut-aba-1"
 },
 "HP ProBook 445R G6": {
  "size": "14″",
  "options": [
   "1366 × 768 · 220 nits · eDP",
   "1920 × 1080 · 220 ou 250 nits · eDP"
  ],
  "version": "",
  "source": "https://h10032.www1.hp.com/ctg/Manual/c06320014.pdf#page=88"
 },
 "HP ProBook 450 G5": {
  "size": "15,6″",
  "options": [
   "Full HD"
  ],
  "version": "Japon",
  "source": "https://jp.ext.hp.com/notebooks/business/probook_450_g5/"
 },
 "HP ProBook 450 G6": {
  "size": "15,6″",
  "options": [
   "1366 × 768 · LCD · LED · 220 nits · Mat · 16:9"
  ],
  "version": "Japon",
  "source": "https://jp.ext.hp.com/content/dam/jp-ext-hp-com/jp/ja/ec/lib/products/portables/specs/450g6_bto.pdf#page=1"
 },
 "HP ProBook 450 G7": {
  "size": "15,6″",
  "options": [
   "1920 × 1080 · 220 ou 400 nits"
  ],
  "version": "",
  "source": "https://kaas.hpcloud.hp.com/pdf-public/pdf_12667813_en-US-1.pdf#page=94"
 },
 "HP ProBook 455 G6": {
  "size": "15,6″",
  "options": [
   "1920 × 1080 · eDP · WLED · Mat · 250 nits · 45 % NTSC"
  ],
  "version": "",
  "source": "https://www.hp.com/us-en/shop/pdp/hp-probook-455-g6-notebook-pc-p-6kj62ut-aba-1"
 },
 "HP ProBook 455R G6": {
  "size": "15,6″",
  "options": [
   "1366 × 768 · 220 nits",
   "1920 × 1080 · 220 ou 250 nits"
  ],
  "version": "",
  "source": "https://kaas.hpcloud.hp.com/pdf-public/pdf_12661776_en-US-1.pdf#page=89"
 },
 "HP ProBook 470 G5": {
  "size": "17,3″",
  "options": [
   "1600 × 900 · TFT · LED · 16:9",
   "1920 × 1080 · TFT · LED · 16:9"
  ],
  "version": "Japon",
  "source": "https://jp.ext.hp.com/content/dam/jp-ext-hp-com/jp/ja/ec/lib/products/portables/specs/470g5_bto.pdf#page=1"
 },
 "HP ProBook 640 G5": {
  "size": "14″",
  "options": [
   "1366 × 768 · 220 nits",
   "1920 × 1080 · 250 nits ou 700 nits (confidentialité)"
  ],
  "version": "",
  "source": "https://kaas.hpcloud.hp.com/pdf-public/pdf_12667557_en-US-1.pdf#page=104"
 },
 "HP ProBook 640 G7": {
  "source": "https://support.hp.com/emea_middle_east-en/product/product-specs/hp-probook-640-g7-notebook-pc/35704806",
  "options": [],
  "version": ""
 },
 "Lenovo ThinkPad T440": {
  "size": "14″",
  "options": [
   "1366 × 768 · 200 nits · 350:1",
   "1600 × 900 · 250 nits · 400:1"
  ],
  "version": "",
  "source": "https://psref.lenovo.com/syspool/Sys/PDF/ThinkPad/ThinkPad_T440/ThinkPad_T440_Spec.PDF#page=1",
  "common": "16:9 · Rétroéclairage LED · Antireflet"
 },
 "Lenovo ThinkPad T460": {
  "size": "14″",
  "options": [
   "1366 × 768 · 200 nits · 350:1",
   "1920 × 1080 · IPS · 250 nits · 700:1 · 160°"
  ],
  "version": "",
  "source": "https://psref.lenovo.com/syspool/Sys/i_pdf/psref502EMEA.pdf#page=191",
  "common": "16:9 · Rétroéclairage LED · Antireflet"
 },
 "Lenovo ThinkPad T470": {
  "size": "14″",
  "options": [
   "1366 × 768 · 220 nits · 400:1",
   "1920 × 1080 · 220 nits · 400:1 ou 500:1",
   "1920 × 1080 · IPS · 250 nits · 700:1 · 170°"
  ],
  "version": "",
  "source": "https://psref.lenovo.com/syspool/Sys/i_pdf/psref531.pdf#page=102",
  "common": "16:9 · Rétroéclairage LED · Antireflet"
 },
 "Lenovo ThinkPad T480": {
  "size": "14″",
  "options": [
   "1366 × 768 · 220 nits · 400:1",
   "1920 × 1080 · IPS · 250 nits · 700:1 · 170°",
   "2560 × 1440 · IPS · 300 nits · 700:1 · 72 % · 170°"
  ],
  "version": "",
  "source": "https://psref.lenovo.com/syspool/Sys/i_pdf/psref535.pdf#page=125",
  "common": "16:9 · Rétroéclairage LED · Antireflet"
 },
 "Lenovo ThinkPad T490": {
  "size": "14″",
  "options": [
   "1366 × 768 · TN · Mat · 220 nits · 400:1 · 45% · 90°",
   "1920 × 1080 · IPS · Mat · 250 nits non tactile ou 300 nits tactile · 700:1 · 45%",
   "1920 × 1080 · IPS · Mat · 400 nits · Low Power · 800:1 · 72%",
   "1920 × 1080 · IPS · Mat · 400 nits · Privacy Guard · 1000:1 · 72%",
   "2560 × 1440 · IPS · Brillant · Dolby Vision HDR · 500 nits · 1500:1 · 100% Adobe"
  ],
  "version": "",
  "source": "https://psref.lenovo.com/syspool/Sys/i_pdf/psref548.pdf#page=73",
  "common": "16:9"
 }
};
const key=s=>s.toLowerCase().replace(/[\s_‐‑–—-]+/g,'');
const index=new Map();
for(const label of Object.keys(records)){
 const [brand,series,...rest]=label.split(' '),model=rest.join(' ');
 const sku=records[label].version||'';
 const aliases=[label,series+' '+model,brand+' '+model,model];
 if(/^[A-Z0-9.-]{5,}$/.test(sku))aliases.push(sku,brand+' '+sku);
 for(const s of aliases){
  const k=key(s);index.set(k,index.has(k)&&index.get(k)!==label?null:label)
 }
}
const css=document.createElement('style');
css.textContent=`
.displaySpec{box-sizing:border-box;display:block;width:100%;min-width:0;background:#f5f8fc;color:#20344b;border:1px solid #dce4ed;border-radius:13px;padding:12px 14px;margin:10px 0;font:14px/1.5 system-ui;text-align:left;overflow-wrap:anywhere}
.displaySpec summary{display:list-item;cursor:pointer;font-weight:750;color:#193a5e}
.displaySpec[open] summary{margin-bottom:8px}
.displaySpec .panelFacts{display:grid;grid-template-columns:minmax(0,1fr);gap:6px;margin-top:6px}
.displaySpec .panelFacts b{background:#fff;border:1px solid #dce4ed;border-radius:6px;padding:4px 7px;font-size:13px;font-weight:550}
.displaySpec .panelNote{display:block;font-size:12px;margin-top:8px;color:#465976}
.displaySpec a,#needCard .displaySpec a{display:inline-block;font-weight:650;color:#155795;margin-top:8px;text-decoration:underline}
.pcBadges .displaySpec{flex:1 1 100%;max-width:100%}
`;
document.head.append(css);
function el(tag,str){const n=document.createElement(tag);n.textContent=str;return n}
function card(ref,open=false){
 const label=index.get(key(ref))||ref;
 const entry=records[label],brand=label.split(' ')[0].toLowerCase();
 const host=({dell:'dell.com',lenovo:'psref.lenovo.com',hp:'support.hp.com',acer:'acer.com',asus:'asus.com'})[brand];
 const box=el('details','');box.className='displaySpec';box.open=open;
 box.append(el('summary','Écran · '+label));
 const {source:url,options:facts,version,size,common}=entry||{};
 if(facts?.length){
  if(version)box.append(el('div','Version documentée · '+version));
  if(size||common)box.append(el('div',[size,common].filter(Boolean).join(' · ')));
  const info=el('div','');info.className='panelFacts';
  facts.forEach((item,i)=>info.append(el('b',(facts.length>1?'Option '+(i+1)+' · ':'')+item)));
  box.append(info);
  if(!/\b(?:IPS|OLED|TN|WVA|VA|PLS|UWVA|SVA)\b/i.test([common,...facts].join(' ')))box.append(el('div','Technologie précise de la dalle non confirmée.'))
 }
 const note=el('div',facts?.length?'Les écrans varient selon la configuration. Avant achat, vérifiez la référence sur la dalle, le nombre de broches et la position du connecteur.':'Écran non confirmé. Vérifiez le numéro de produit exact chez le constructeur.');
 note.className='panelNote';box.append(note);
 if(url||host){
  const link=el('a',url?'Fiche constructeur ↗':'Rechercher chez le constructeur ↗');
  link.href=url||'https://www.google.com/search?q='+encodeURIComponent('site:'+host+' "'+label+'" display specifications');
  link.target='_blank';link.rel='noopener noreferrer';box.append(link)
 }
 return box
}
function lookup(input,target){
 const value=input.trim().replace(/^(?:dalle|écran|ecran|lcd|screen|clavier|batterie|carcasse)\s+/i,'');
 const label=index.get(key(value));
 if(target.dataset.label===(label||''))return;
 target.dataset.label=label||'';target.replaceChildren();
 if(label)target.append(card(label,true))
}
window.pcDisplay={card,lookup}
})();