(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf, __hasOwnProp = Object.prototype.hasOwnProperty;
  var __esm = (fn, res, err) => function() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __commonJS = (cb, mod) => function() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from == "object" || typeof from == "function")
      for (let key of __getOwnPropNames(from))
        !__hasOwnProp.call(to, key) && key !== except && __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: !0 }) : target,
    mod
  ));

  // src/dil.js
  function oku() {
    if (typeof location > "u") return "tr";
    try {
      let q = new URLSearchParams(location.search).get("lang");
      if (q === "tr" || q === "en")
        return localStorage.setItem(ANAHTAR, q), q;
      let s = localStorage.getItem(ANAHTAR);
      if (s === "tr" || s === "en") return s;
    } catch {
    }
    return "en";
  }
  function sayfayiCevir(kok = document) {
    document.documentElement.lang = DIL, !TR && (kok.querySelectorAll("[data-en]").forEach((el) => {
      el.textContent = el.dataset.en;
    }), kok.querySelectorAll("[data-en-html]").forEach((el) => {
      el.innerHTML = el.dataset.enHtml;
    }), kok.querySelectorAll("[data-en-title]").forEach((el) => {
      el.title = el.dataset.enTitle;
    }), kok.querySelectorAll("[data-en-placeholder]").forEach((el) => {
      el.placeholder = el.dataset.enPlaceholder;
    }), document.body.dataset.enDocTitle && (document.title = document.body.dataset.enDocTitle));
  }
  var ANAHTAR, DIL, TR, t, init_dil = __esm({
    "src/dil.js"() {
      ANAHTAR = "camKubbeDil";
      DIL = oku(), TR = DIL === "tr", t = (tr, en) => TR ? tr : en;
    }
  });

  // src/uzman-kartlar-en.js
  var BITKI_UZMAN_EN, HAYVAN_UZMAN_EN, EK_CANLILAR_EN, init_uzman_kartlar_en = __esm({
    "src/uzman-kartlar-en.js"() {
      BITKI_UZMAN_EN = {
        tatlipatates: {
          ad: "Sweet potato",
          aile: "Convolvulaceae (morning glory family)",
          koken: "Tropical Central and South America",
          form: "Trailing perennial vine; grown as an annual",
          boy: "Stems trail 1\u20134 m; tuber 0.1\u20131 kg",
          botanik: "The edible part is not a stem but a swollen, starch-storing lateral root (storage root). Short days and warmth trigger tuber formation. Orange varieties are very rich in beta-carotene. It propagates easily from stem cuttings; seed is used only in breeding.",
          kubbe: "The dome's number-one food: 2,765 kg over two years, ~494 kcal per person per day (D). The leaf tips fed both people (as a vegetable) and goats. When broad mites ruined the white potatoes, the crew turned to sweet potato (D).",
          bagli: ["Temperature 20\u201330 \xB0C", "Loose, well-drained soil", "Short days (tubers)"],
          etkiler: ["Goats (leaf fodder)", "Crew calories", "Ground cover (reduces erosion)"],
          risk: "Broad mites and spider mites; harvesting too many leaves shrinks the tubers.",
          verim: "Year 1 2.25 kg/m\xB2, year 2 1.95 kg/m\xB2 (D)",
          dongu: "95\u2013120 days (L)",
          isik: "600\u20131,000 \xB5mol m\u207B\xB2 s\u207B\xB9 (M)"
        },
        patates: {
          ad: "White potato",
          aile: "Solanaceae (nightshade family)",
          koken: "Andes (Peru\u2013Bolivia)",
          form: "Annual herb",
          boy: "0.5\u20131 m",
          botanik: 'The tuber is the tip of an underground stem (stolon); the "eyes" are stem buds. Cool nights (15\u201320 \xB0C) boost tuber formation; above 25 \xB0C yields fall. Tubers that turn green in light accumulate solanine.',
          kubbe: "The staple of the original plan; broad mites did heavy damage. 240 kg over two years, ~31 kcal per person per day (D).",
          bagli: ["Cool night temperatures", "Loose soil"],
          etkiler: ["Crew calories"],
          risk: "Broad mites, powdery mildew; the warm dome air weakens tuber set.",
          verim: "0.63 \u2192 1.42 kg/m\xB2 (D)",
          dongu: "105\u2013145 days (L)",
          isik: "900\u20131,300 \xB5mol m\u207B\xB2 s\u207B\xB9 (L)"
        },
        pirinc: {
          ad: "Rice",
          aile: "Poaceae (grass family)",
          koken: "South and East Asia",
          form: "Annual aquatic grass",
          boy: "0.6\u20131.5 m",
          botanik: "Air tissue (aerenchyma) in its stems and roots carries oxygen from leaf to root, which lets it live underwater. It self-pollinates and needs no insect pollination. Flooded soil becomes anoxic, where methane forms and nitrogen is lost (denitrification).",
          kubbe: "Grown in two rice paddies together with Azolla and tilapia. 0.29 \u2192 0.20 kg/m\xB2, ~168 kcal per person per day (D). The paddies had a denitrification problem (D). A crew member was injured threshing rice (D).",
          bagli: ["Standing water", "Strong light", "Azolla (nitrogen)"],
          etkiler: ["Tilapia (shade, shelter)", "Crew calories", "Methane and N\u2082O source"],
          risk: "Yields fall in winter light; gas builds up in the flooded soil.",
          verim: "0.29 \u2192 0.20 kg/m\xB2 (D)",
          dongu: "90\u2013150 days (L)",
          isik: "Uncertain"
        },
        bugday: {
          ad: "Wheat",
          aile: "Poaceae (grass family)",
          koken: "Fertile Crescent (including south-eastern Anatolia)",
          form: "Annual cereal",
          boy: "0.6\u20131.2 m",
          botanik: "A hybrid with six sets of chromosomes (hexaploid); gluten proteins give it its bread-making quality. Self-pollinating. Temperatures above 30 \xB0C during heading cause floret sterility.",
          kubbe: "Bread flour. 0.22 \u2192 0.14 kg/m\xB2, ~108 kcal per person per day (D). The crew tried to keep it below 29.5 \xB0C; Pythium root rot appeared (D). Threshing by hand took a lot of labour.",
          bagli: ["Cool growing season", "Strong light"],
          etkiler: ["Bread", "Straw (animal bedding)"],
          risk: "Low winter light, Pythium.",
          verim: "0.22 \u2192 0.14 kg/m\xB2 (D)",
          dongu: "120\u2013150 days (L)",
          isik: "Uncertain"
        },
        sorgum: {
          ad: "Sorghum",
          aile: "Poaceae (grass family)",
          koken: "North-east Africa",
          form: "Annual cereal",
          boy: "1\u20133 m",
          botanik: "A C4 plant: it first captures CO\u2082 in a four-carbon acid and concentrates it in bundle-sheath cells, so it uses water and nitrogen very efficiently in heat and strong light. In drought it rolls its leaves and limits water loss with its waxy surface.",
          kubbe: "Chicken feed and flour: 0.24 \u2192 0.17 kg/m\xB2, ~107 kcal per person per day (D). Being C4, it gained less than C3 plants from the dome's high CO\u2082 and low O\u2082 (I).",
          bagli: ["Strong light", "Warmth"],
          etkiler: ["Chicken feed", "Flour"],
          risk: "Pythium, cockroach damage, winter light.",
          verim: "0.24 \u2192 0.17 kg/m\xB2 (D)",
          dongu: "120\u2013130 days (L)",
          isik: "\u22481,707 \xB5mol m\u207B\xB2 s\u207B\xB9 (M)"
        },
        misir: {
          ad: "Maize",
          aile: "Poaceae (grass family)",
          koken: "Southern Mexico (domesticated from teosinte)",
          form: "Annual cereal",
          boy: "1.5\u20133 m",
          botanik: "The male flower (tassel) is at the top and the female flower (ear) on the side of the stem; it is wind-pollinated. Each silk leads to a single kernel: if pollination is incomplete, the cob has empty rows.",
          kubbe: "One of the crops whose seed was brought into the dome (D, secondary). Its yield is not given separately in the sources. In the windless dome the crew would assist pollination by shaking the plants by hand (I).",
          bagli: ["Wind or hand pollination", "Strong light"],
          etkiler: ["Chicken feed", "Flour"],
          risk: "Incomplete pollination without wind.",
          verim: "Not in the sources",
          dongu: "90\u2013120 days (L)",
          isik: "Uncertain"
        },
        yerfistigi: {
          ad: "Peanut",
          aile: "Fabaceae (legume family)",
          koken: "South America (Bolivia\u2013Argentina)",
          form: "Annual legume",
          boy: "0.3\u20130.5 m",
          botanik: "The stalk of the fertilised flower (gynophore) grows down and buries itself in the soil; the pod ripens underground. It fixes nitrogen from the air with Bradyrhizobium bacteria in its roots.",
          kubbe: "The main source of fat: 147 kg over two years, ~146 kcal per person per day (D). It added nitrogen to the soil.",
          bagli: ["Loose, sandy soil", "Rhizobium bacteria"],
          etkiler: ["Soil nitrogen", "Crew's fat needs"],
          risk: "Broad mites, root diseases.",
          verim: "147 kg over two years (D)",
          dongu: "120\u2013150 days (L)",
          isik: "Uncertain"
        },
        lablab: {
          ad: "Lablab bean",
          aile: "Fabaceae (legume family)",
          koken: "Africa (a very old crop in Asia)",
          form: "Perennial climbing legume",
          boy: "Climbs 3\u20136 m",
          botanik: "A drought-tolerant, deep-rooted legume that fixes nitrogen. Ripe seeds must not be eaten uncooked (they contain cyanogenic glycosides).",
          kubbe: "After the mite outbreak it became the crew's plant protein: 144 kg over two years, ~84 kcal per person per day (D). Its leaves fed the goats.",
          bagli: ["Support (poles)", "Rhizobium"],
          etkiler: ["Goat fodder", "Soil nitrogen"],
          risk: "Mites; cockroaches.",
          verim: "144 kg over two years (D)",
          dongu: "Depends on variety",
          isik: "\u22482,000 \xB5mol m\u207B\xB2 s\u207B\xB9 (M)"
        },
        fasulye: {
          ad: "Common bean",
          aile: "Fabaceae (legume family)",
          koken: "Central and South America",
          form: "Annual legume",
          boy: "Bush 0.5 m; pole 2\u20133 m",
          botanik: "Self-pollinating; fixes nitrogen. The undersides of its leaves are very vulnerable to spider mites and other mites.",
          kubbe: '"A bowl of beans" at breakfast (D). Broad mites attacked the beans too (D).',
          bagli: ["Rhizobium", "Mild weather"],
          etkiler: ["Protein", "Soil nitrogen"],
          risk: "Broad mites, spider mites.",
          verim: "Not given separately in the sources",
          dongu: "60\u201390 days (L)",
          isik: "Uncertain"
        },
        pancar: {
          ad: "Beet",
          aile: "Amaranthaceae (amaranth family)",
          koken: "Mediterranean coasts (wild sea beet)",
          form: "Biennial; root and leaves in the first year",
          boy: "0.3\u20130.6 m",
          botanik: "Its ancestor lived on salty shores, so it is relatively salt-tolerant. The red colour comes from betalain pigments. Leaf (chard) and root are the same plant; picking too many leaves shrinks the root.",
          kubbe: "The most reliable crop in winter light. Roots 760 kg, leaves 432 kg (D); leaf yield fell 76% in year 2.",
          bagli: ["Cool weather", "Moderate light"],
          etkiler: ["Vegetable", "Goat fodder (leaves)"],
          risk: "Over-harvesting the leaves.",
          verim: "Root 2.83 \u2192 2.20; leaves 2.64 \u2192 0.63 kg/m\xB2 (D)",
          dongu: "60\u201390 days (L)",
          isik: "Uncertain"
        },
        biber: {
          ad: "Pepper",
          aile: "Solanaceae (nightshade family)",
          koken: "Mexico",
          form: "Short-lived perennial, grown as an annual",
          boy: "0.4\u20131 m",
          botanik: "Its heat comes from capsaicin; it self-pollinates, but vibration (wind, bees) improves fruit set.",
          kubbe: "One of the crops worst hit by broad mites (D).",
          bagli: ["Warmth", "Vibration (pollination)"],
          etkiler: ["Vegetable, vitamin C"],
          risk: "Broad mites (leaf curl).",
          verim: "Not in the sources",
          dongu: "90\u2013150 days (L)",
          isik: "Uncertain"
        },
        patlican: {
          ad: "Eggplant",
          aile: "Solanaceae (nightshade family)",
          koken: "India and South-east Asia",
          form: "Perennial grown as an annual",
          boy: "0.5\u20131.2 m",
          botanik: 'Loves heat; its flowers are fertilised best by vibration (bumblebee "buzz pollination").',
          kubbe: "Broad mites attacked the eggplants too (D).",
          bagli: ["Warmth", "Vibration"],
          etkiler: ["Vegetable"],
          risk: "Broad mites, spider mites.",
          verim: "Not in the sources",
          dongu: "100\u2013150 days (L)",
          isik: "Uncertain"
        },
        kabak: {
          ad: "Squash",
          aile: "Cucurbitaceae (gourd family)",
          koken: "The Americas",
          form: "Annual trailing plant",
          boy: "Runners 2\u20135 m",
          botanik: "Male and female flowers are separate; they usually open in the morning and close the same day. The pollen is heavy and sticky and is not carried by wind: it needs bee visits or a human hand.",
          kubbe: "When the pollinators disappeared, the crew hand-pollinated squash flowers with brushes (D). No species was named, so this card is at genus level.",
          bagli: ["Bee or hand pollination"],
          etkiler: ["Vegetable"],
          risk: "No fruit without pollinators; powdery mildew.",
          verim: "Not in the sources",
          dongu: "50\u2013100 days (L)",
          isik: "Uncertain"
        },
        azolla: {
          ad: "Azolla (water fern)",
          aile: "Salviniaceae",
          koken: "Fresh waters worldwide",
          form: "Small floating fern",
          boy: "1\u20132.5 cm",
          botanik: "A cyanobacterium living in cavities in its leaves fixes nitrogen from the air (traditionally called Anabaena azollae; its classification has been revisited and the names Trichormus/Nostoc azollae are also used). The partnership passes from mother plant to offspring over generations. In good conditions it can double in a few days.",
          kubbe: "A nitrogen source in the rice paddies and ponds; feed for chickens and tilapia (D).",
          bagli: ["Still water", "Phosphorus"],
          etkiler: ["Rice (nitrogen)", "Chickens and tilapia (feed)"],
          risk: "When it covers the surface it uses up the water's O\u2082 at night.",
          verim: "2.9\u20135.8 g dry matter/m\xB2/day (L)",
          dongu: "Continuous",
          isik: "\u2248400 \xB5mol m\u207B\xB2 s\u207B\xB9 (L)"
        },
        leucaena: {
          ad: "Leucaena tree",
          aile: "Fabaceae (legume family)",
          koken: "Southern Mexico and Central America",
          form: "Fast-growing tree",
          boy: "5\u201320 m",
          botanik: 'A nitrogen-fixing "nurse" tree: it casts shade quickly and feeds the soil with its leaf fall. Its leaves contain mimosine, which is harmful to non-ruminants and also to ruminants that lack the rumen bacteria that break it down: goats should get it only in limited amounts. It is invasive in many countries.',
          kubbe: "Planted to build a canopy quickly over the young forest; it reached 12\u201316 m, pressed against the glass and had to be cut (D).",
          bagli: ["Light", "Rhizobium"],
          etkiler: ["Shade for the lower layers", "Soil nitrogen", "Carbon store"],
          risk: "Hits the dome ceiling; pruning takes labour.",
          verim: "n/a",
          dongu: "Perennial",
          isik: "In shade capacity falls from 19.6 to 6.5 (M)"
        },
        ceiba: {
          ad: "Kapok tree",
          aile: "Malvaceae (mallow family)",
          koken: "Central and South America, West Africa",
          form: "Giant forest tree",
          boy: "60\u201370 m in the wild",
          botanik: 'One of the "emergent" trees that rise above the forest canopy; it has buttress roots. In the wild its flowers are pollinated at night by bats (there were no bats in the dome); the cottony fibre around its seeds (kapok) does not sink in water.',
          kubbe: "With the dome ceiling at ~28 m, such a tree has to be watched and pruned constantly. Its presence in the dome is not confirmed.",
          bagli: ["Moist soil", "Bats (pollination)"],
          etkiler: ["Humid, shady microclimate"],
          risk: "Height limit; no pollinator.",
          verim: "n/a",
          dongu: "Perennial",
          isik: "Uncertain"
        },
        cecropia: {
          ad: "Cecropia",
          aile: "Urticaceae (nettle family)",
          koken: "Tropical America",
          form: "Pioneer tree",
          boy: "10\u201320 m",
          botanik: "The pioneer that first fills newly opened light gaps. In the wild, Azteca ants live in its hollow trunk (there were none in the dome) and protect the tree from herbivores; in return the tree feeds them food bodies.",
          kubbe: "Tree trunks are said to have stayed weak in the windless dome (not confirmed). Its presence in the dome is not confirmed.",
          bagli: ["Light gap"],
          etkiler: ["Fast carbon uptake"],
          risk: "Weak trunk, toppling.",
          verim: "n/a",
          dongu: "Perennial",
          isik: "Uncertain"
        },
        pachira: {
          ad: "Guiana chestnut",
          aile: "Malvaceae (mallow family)",
          koken: "Wetlands of Central and South America",
          form: "Wetland tree",
          boy: "5\u201318 m",
          botanik: "Lives along rivers and in flooded forests; bats visit its large night-opening flowers. Its seeds are eaten roasted.",
          kubbe: "Represents the v\xE1rzea (riverside forest) zone; its presence in the dome is not confirmed.",
          bagli: ["Wet soil"],
          etkiler: ["Forest\u2013marsh transition"],
          risk: "Almost none.",
          verim: "n/a",
          dongu: "Perennial",
          isik: "Uncertain"
        },
        muz: {
          ad: "Banana",
          lat: "Musa AAA (Cavendish group)",
          aile: "Musaceae (banana family)",
          koken: "South-east Asia and New Guinea",
          form: "Giant herb (not a tree)",
          boy: "2\u20136 m",
          botanik: 'The "trunk" is really tightly wrapped leaf sheaths (a pseudostem). Edible bananas are seedless and sterile: they set fruit without pollination (parthenocarpy) and spread by suckers. Each pseudostem fruits once and dies.',
          kubbe: "The main sweetener: 2,171 kg over two years, ~220 kcal per person per day (D). Grown in the ginger belt and the farm.",
          bagli: ["Temperature >15 \xB0C", "Plenty of water"],
          etkiler: ["Crew's sugar", "Broad shade"],
          risk: "Shades neighbouring plots; growth stops in the cold.",
          verim: "2,171 kg over two years (D)",
          dongu: "300\u2013365 days (L)",
          isik: "\u2248778 \xB5mol m\u207B\xB2 s\u207B\xB9 (M)"
        },
        papaya: {
          ad: "Papaya",
          aile: "Caricaceae",
          koken: "Southern Mexico and Central America",
          form: "Short-lived unbranched small tree",
          boy: "2\u201310 m",
          botanik: "It has male, female and hermaphrodite plants; fruit needs a female or hermaphrodite plant. The papain in its fruit is a protein-digesting enzyme. It bears its first fruit in 6\u20139 months.",
          kubbe: "1,216 kg over two years (D). When the pollinators disappeared its flowers were pollinated by hand (D).",
          bagli: ["Pollination (insects or by hand)", "Warmth"],
          etkiler: ["Vitamin C", "Crew's fruit"],
          risk: "Fruit set falls in low light.",
          verim: "1,216 kg over two years (D)",
          dongu: "Perennial",
          isik: "Uncertain"
        },
        kahve: {
          ad: "Coffee",
          aile: "Rubiaceae (madder family)",
          koken: "Mountain forests of Ethiopia",
          form: "Evergreen shrub",
          boy: "2\u20135 m (pruned to 2 m)",
          botanik: "An understorey shrub that grows in shade; self-pollinating. Caffeine protects its leaves and seeds from insects. It gives its first crop in 3\u20134 years.",
          kubbe: "The young trees in the forest yielded little: one cup per person on a Sunday morning every few weeks (D). A symbol of morale.",
          bagli: ["Shade", "Cool nights"],
          etkiler: ["Crew morale"],
          risk: "Small yield, space cost.",
          verim: "Very little (D)",
          dongu: "Perennial",
          isik: "300\u2013700 \xB5mol m\u207B\xB2 s\u207B\xB9 (L)"
        },
        zencefil: {
          ad: "Ginger",
          aile: "Zingiberaceae (ginger family)",
          koken: "South-east Asia",
          form: "Perennial rhizomatous herb",
          boy: "0.6\u20131.2 m",
          botanik: "The edible part is an underground stem (rhizome). The cultivated form rarely sets seed; it is propagated from rhizome pieces.",
          kubbe: 'The "ginger belt" at the forest edge was planted with banana, ginger and canna; it shielded the forest from the dry savanna air and strong light (D).',
          bagli: ["Partial shade", "Humidity"],
          etkiler: ["Forest-edge buffer", "Spice"],
          risk: "Rhizome rot.",
          verim: "Not in the sources",
          dongu: "8\u201310 months (L)",
          isik: "Uncertain"
        },
        kanna: {
          ad: "Canna",
          aile: "Cannaceae",
          koken: "Tropical America",
          form: "Perennial rhizomatous herb",
          boy: "1\u20132.5 m",
          botanik: 'Its rhizome is starchy (eaten as "achira" in the Andes). Its seeds are so hard that in some places they have been used as shot.',
          kubbe: "A member of the ginger belt (D). No species was named, so the common species is representative.",
          bagli: ["Humidity", "Light"],
          etkiler: ["Forest-edge buffer"],
          risk: "Low.",
          verim: "n/a",
          dongu: "Perennial",
          isik: "Uncertain"
        },
        bambu: {
          ad: "Bamboo",
          lat: "Bambusoideae (representative)",
          aile: "Poaceae (grass family)",
          koken: "Tropics of Asia, the Americas and Africa",
          form: "Giant woody grass",
          boy: "3\u201320 m",
          botanik: "Culms reach full height in a single season and then only harden. Many species flower all at once every few decades and then die.",
          kubbe: "A bamboo buffer was planted to separate the forest from the savanna (D). No species name.",
          bagli: ["Water"],
          etkiler: ["Wind and light buffer", "Building material"],
          risk: "Spreads by rhizomes.",
          verim: "n/a",
          dongu: "Perennial",
          isik: "Uncertain"
        },
        egrelti: {
          ad: "Fern",
          lat: "Pteridophyta (representative)",
          aile: "Various (ferns)",
          koken: "Worldwide",
          form: "Flowerless plant that reproduces by spores",
          boy: "0.3\u20132 m (tree ferns 10 m)",
          botanik: "It makes no seeds or flowers; it releases spores from sporangia on the underside of its fronds. The small heart-shaped stage that grows from a spore (prothallus) needs water for fertilisation: that is why it loves the moist forest floor.",
          kubbe: "Represents the shade-loving plants of the forest floor; the sources give no species list.",
          bagli: ["Shade", "High humidity"],
          etkiler: ["Covers the soil, holds moisture"],
          risk: "Drying out.",
          verim: "n/a",
          dongu: "Perennial",
          isik: "Low"
        },
        sabahsefasi: {
          ad: "Morning glory",
          aile: "Convolvulaceae (morning glory family)",
          koken: "Tropical America",
          form: "Fast-growing twining vine",
          boy: "Runners 3\u201310 m",
          botanik: "A close relative of sweet potato. Its shoot tip circles until it finds support (circumnutation), then twines around it. Its flowers open in the morning and close in the afternoon.",
          kubbe: "It smothered the forest and the savanna; the crew cut it back by hand for weeks (D). It binds a lot of carbon but shades the trees.",
          bagli: ["Light", "Support"],
          etkiler: ["Shades trees and grasses", "Fast carbon uptake"],
          risk: "Invasion; pruning takes labour.",
          verim: "n/a",
          dongu: "Depends on species",
          isik: "Uncertain"
        },
        carkifelek: {
          ad: "Passion flower",
          aile: "Passifloraceae",
          koken: "Tropical America",
          form: "Vine climbing by tendrils",
          boy: "Runners 5\u201310 m",
          botanik: "Its complex flowers attract large bees and hummingbirds. Cyanogenic compounds in its leaves deter herbivores; Heliconius butterflies are specialist herbivores that can overcome this defence.",
          kubbe: "Together with morning glory it smothered the canopy (D). Its fruit is edible.",
          bagli: ["Light", "Pollinator (for fruit)"],
          etkiler: ["Shades the canopy"],
          risk: "Invasion.",
          verim: "n/a",
          dongu: "Depends on species",
          isik: "\u2248420 \xB5mol m\u207B\xB2 s\u207B\xB9 (M)"
        },
        savanotu: {
          ad: "Savanna grass",
          lat: "Hyparrhenia rufa (representative)",
          aile: "Poaceae (grass family)",
          koken: "Tropical Africa",
          form: "Perennial bunch grass",
          boy: "0.6\u20132.5 m",
          botanik: "Most C4 grasses dominate hot, bright, seasonally dry places. It is fire-adapted: its growing points sit near the soil surface and it resprouts after burning.",
          kubbe: "The crew cut and stored savanna grass dry to lower CO\u2082 (D). The sources give no species name.",
          bagli: ["Strong light", "Warmth"],
          etkiler: ["Carbon store (when cut)", "Habitat for katydids and ants"],
          risk: "Overgrown by vines.",
          verim: "n/a",
          dongu: "Perennial",
          isik: "Uncertain"
        },
        akasya: {
          ad: "Acacia",
          lat: "Vachellia / Acacia spp. (representative)",
          aile: "Fabaceae (legume family)",
          koken: "Savannas of Africa and Australia",
          form: "Scattered solitary tree",
          boy: "5\u201315 m",
          botanik: 'Fixes nitrogen; thorns and tannins deter herbivores. Most African species have now been moved to the genus Vachellia; the name "Acacia" stayed with the Australian species.',
          kubbe: "Represents the savanna trees; the sources give no species list.",
          bagli: ["Light"],
          etkiler: ["Soil nitrogen", "Shade"],
          risk: "Low.",
          verim: "n/a",
          dongu: "Perennial",
          isik: "Uncertain"
        },
        mangrov: {
          ad: "Red mangrove",
          aile: "Rhizophoraceae",
          koken: "Tropical Atlantic coasts (including Florida)",
          form: "Saltwater tree",
          boy: "3\u201310 m (a few metres in the dome)",
          botanik: "Its prop roots hold the mud; root membranes filter out most of the salt. The seed germinates while still on the tree (vivipary): the spear-like seedling drops and sticks into the mud or floats for months.",
          kubbe: "The Florida Everglades\u2013style marsh took hold (D). The marsh was modelled with more than 600 species (D).",
          bagli: ["Tide-like water exchange", "Salt balance"],
          etkiler: ["Sediment and carbon store", "Nursery for young fish"],
          risk: "Salinity and anoxic sediment.",
          verim: "n/a",
          dongu: "Perennial",
          isik: "\u2264500 \xB5mol m\u207B\xB2 s\u207B\xB9 (M)"
        },
        susumbulu: {
          ad: "Water hyacinth",
          lat: "Pontederia crassipes (formerly Eichhornia crassipes)",
          aile: "Pontederiaceae",
          koken: "Amazon basin",
          form: "Floating perennial",
          boy: "0.1\u20131 m",
          botanik: "Air tissue inside its swollen leaf stalks keeps it afloat. It doubles in a few weeks through side shoots; in the wild it is one of the world's most invasive aquatic plants.",
          kubbe: "It filtered the water in the wastewater marsh (D, Test Module). The surplus was harvested as animal feed.",
          bagli: ["Nutrient-rich water"],
          etkiler: ["Water treatment", "Animal feed"],
          risk: "Overgrowth; uses up O\u2082 as it rots.",
          verim: "n/a",
          dongu: "Continuous",
          isik: "Uncertain"
        },
        kaktus: {
          ad: "Cactus and agave",
          lat: "Opuntia / Agave (representative)",
          aile: "Cactaceae / Asparagaceae",
          koken: "Deserts of the Americas (including Baja California)",
          form: "Succulent-stemmed / succulent-leaved xerophyte",
          boy: "0.3\u20133 m",
          botanik: "CAM photosynthesis: the stomata open at night and CO\u2082 is stored as malic acid; by day, with the stomata closed, it is turned into sugar using light. This way it uses several times less water (roughly 3\u20136\xD7) than C3 plants for the same carbon; the ratio depends on species and conditions.",
          kubbe: "The desert stayed wetter than expected; it changed from cactus-dominated to coastal scrub vegetation (D).",
          bagli: ["Dry air", "Well-drained soil"],
          etkiler: ["Night-time CO\u2082 uptake"],
          risk: "Rot in humidity.",
          verim: "n/a",
          dongu: "Perennial",
          isik: "n/a"
        },
        buzbitkisi: {
          ad: "Ice plant",
          aile: "Aizoaceae",
          koken: "Coasts of southern Africa, the Mediterranean and Baja",
          form: "Annual succulent herb",
          boy: "0.1\u20130.3 m",
          botanik: "One of the few plants that can switch from C3 to CAM under drought or salt stress (facultative CAM); a model species in photosynthesis research. The water bladders on its leaves glitter like ice crystals.",
          kubbe: "Represents the coastal plants of the fog desert; its presence in the dome is not confirmed.",
          bagli: ["Salty, dry soil"],
          etkiler: ["Accumulates soil salt"],
          risk: "Humidity.",
          verim: "n/a",
          dongu: "Annual",
          isik: "n/a"
        },
        alg: {
          ad: "Reef algal turf",
          lat: "Mixed turf algae",
          aile: "Green, red and brown algae; cyanobacteria",
          koken: "Caribbean reefs",
          form: "Short, lawn-like algal cover",
          foto: "Aquatic C3 / CO\u2082 concentrating",
          boy: "A few mm\u2013cm",
          botanik: "Most algae can also use bicarbonate from the water (a carbon-concentrating mechanism). They grow fast and overgrow corals unless grazing fish and urchins keep them down.",
          kubbe: "In the algal-turf scrubbers they took up nitrogen and phosphorus from the water and were scraped off (D). The crew cleaned algae off the coral by hand (D).",
          bagli: ["Light", "Nutrient salts"],
          etkiler: ["Water quality", "Competition with coral", "O\u2082 by day, CO\u2082 at night"],
          risk: "Night respiration, pH swings.",
          verim: "n/a",
          dongu: "Continuous",
          isik: "Uncertain"
        },
        narenciye: {
          ad: "Citrus",
          aile: "Rutaceae (rue family)",
          koken: "South-east Asia and the Himalayan foothills",
          form: "Evergreen small tree",
          boy: "3\u20138 m",
          botanik: "Most cultivated varieties are hybrids propagated by grafting. They need strong light and cool nights for fruit set and colouring.",
          kubbe: "In the ~172 m\xB2 orchard it did poorly because of the structure's shade (D).",
          bagli: ["Strong light"],
          etkiler: ["Vitamin C"],
          risk: "Shade, mealybugs.",
          verim: "Low (D)",
          dongu: "Perennial",
          isik: "Uncertain"
        }
      }, HAYVAN_UZMAN_EN = {
        keci: {
          tak: "Mammals \u203A Even-toed ungulates \u203A Bovids (Bovidae)",
          yer: "Leaves, grass, stems; a selective browser",
          yenir: "The crew (6 kids raised for meat)",
          uzman: "With its four-chambered stomach (rumen) it digests cellulose with the help of microbes; methane is produced in the rumen. Goats choose leaves and twigs over grass, so in the dome they did well on prunings and sweet potato leaves.",
          etk: ["Milk \u2192 crew", "Manure \u2192 compost", "Eats prunings"]
        },
        tavuk: {
          tak: "Birds \u203A Pheasant family (Phasianidae)",
          yer: "Seeds, greens, insects; eats everything",
          yenir: "The crew",
          uzman: "Laying depends on day length: it drops on short days (common practice is 14\u201316 hours of light; the exact threshold varies with breed and age). The light cut by the glass and the winter clouds may explain why eggs were so few in the dome (I). The chickens helped with pest control by eating cockroaches and pill bugs.",
          etk: ["Insect control", "Manure", "Eggs \u2192 crew"]
        },
        domuz: {
          tak: "Mammals \u203A Even-toed ungulates \u203A Pigs (Suidae)",
          yer: "Omnivore (scraps, roots)",
          yenir: "The crew",
          uzman: "The Ossabaw breed lived semi-wild on an island and is genetically prone to storing fat. It makes use of kitchen scraps but competes with people for the same food; that is why it was the first animal removed when calories ran short.",
          etk: ["Kitchen scraps \u2192 meat", "Competes with the crew for food"]
        },
        tilapya: {
          tak: "Ray-finned fishes \u203A Cichlids (Cichlidae)",
          yer: "Algae, Azolla, detritus",
          yenir: "The crew",
          uzman: "In Nile tilapia the female carries the eggs in her mouth (mouthbrooding; not all tilapias do this). It tolerates low oxygen (depending on temperature); it can use the thin oxygen-rich layer at the surface with its gills. In the rice paddy it keeps the field clean by eating insect larvae and algae.",
          etk: ["Keeps the rice paddy clean", "Protein \u2192 crew"]
        },
        galago: {
          tak: "Mammals \u203A Primates \u203A Galagos",
          yer: "Insects, tree gum, fruit",
          yenir: "Nothing",
          uzman: "Small nocturnal primates with huge eyes and superb leaping; relative to body weight their leg muscles are among the strongest of all mammals. They bred inside the dome (D). By hunting insects at night they put slight pressure on the katydid and cockroach populations (I).",
          etk: ["Insect hunting", "Crew morale"]
        },
        sinekkusu: {
          tak: "Birds \u203A Hummingbirds (Trochilidae)",
          yer: "Flower nectar, small insects",
          yenir: "Nothing",
          uzman: "It has the fastest metabolism of any bird; at night it lowers its body temperature and enters torpor to save energy. It needs a constant supply of nectar: when flowers became scarce in the dome they could not survive (D).",
          etk: ["Pollination"]
        },
        ari: {
          tak: "Insects \u203A Hymenoptera \u203A Bees (Apidae)",
          yer: "Nectar and pollen",
          yenir: "Nothing",
          uzman: `Forager bees navigate using the sun's position, UV and the polarised-light pattern of the sky. The leading explanation proposed after the experiment is that glass blocking 99% of UV disrupted this compass; it was not measured directly in the dome. The colony is a "superorganism" kept at 34\u201335 \xB0C.`,
          etk: ["Pollination (papaya, squash, fruit)", "Honey"]
        },
        karinca: {
          tak: "Insects \u203A Hymenoptera \u203A Ants (Formicidae)",
          yer: "Omnivore; honeydew from aphids and mealybugs",
          yenir: "Few",
          uzman: "It forms many-queened colonies that spread by budding; one of the world's most widespread invasive ants. It protects aphids and mealybugs from predators for their honeydew, so it can indirectly increase pests.",
          etk: ["Wiped out other ants, katydids and crickets (D)", "Protects mealybugs and aphids"]
        },
        hamam: {
          tak: "Insects \u203A Cockroaches (Blattodea)",
          yer: "Scavenger; eats everything",
          yenir: "Chickens (via traps)",
          uzman: "It explodes in warm, humid places full of scraps; the egg case (ootheca) protects the eggs from drying out. In the dome, plant-oil spray was seen to attract them to the leaves (D).",
          etk: ["Crop damage (young shoots)", "Chicken feed"]
        },
        katydid: {
          tak: "Insects \u203A Orthoptera \u203A Katydids (Tettigoniidae)",
          yer: "Leaves; some eat insects",
          yenir: "Galago, lizards",
          uzman: "The males sing by rubbing their wings together; much of the night's sound comes from them. In the dome their numbers exploded (D), but the crazy ant wiped out some katydids (D).",
          etk: ["Leaf consumption", "Night sounds"]
        },
        broad: {
          tak: "Arachnids \u203A Mites \u203A Tarsonemidae",
          yer: "Sap of young leaves and buds",
          yenir: "Predatory mites",
          uzman: "Too small to see with the naked eye (~0.2 mm). Substances in its saliva curl and harden the leaves. The male carries the immature female to new shoots, which is why outbreaks spread so fast.",
          etk: ["Damage to white potato, sweet potato, beans, pepper, eggplant (D)"]
        },
        tetra: {
          tak: "Arachnids \u203A Mites \u203A Tetranychidae",
          yer: "Leaf cell contents",
          yenir: "Phytoseiulus predatory mite",
          uzman: "It multiplies in dry, hot air and covers the undersides of leaves with webbing. Washing with water and raising humidity worked in the dome (D). It quickly becomes resistant to pesticides.",
          etk: ["Leaf yellowing, yield loss"]
        },
        ugur: {
          tak: "Insects \u203A Beetles \u203A Ladybirds (Coccinellidae)",
          yer: "Aphids, mealybugs",
          yenir: "Nothing",
          uzman: 'The only successful predator released in the dome that held on for two years was Cryptolaemus montrouzieri (the "mealybug destroyer"), used against mealybugs (D). The game model was built with values for the aphid predator Hippodamia convergens (R); the real species was different, and the correction is noted for the next calibration.',
          etk: ["Mealybug and aphid control"]
        },
        tespih: {
          tak: "Crustaceans \u203A Isopods (Isopoda)",
          yer: "Decaying plants, young seedlings",
          yenir: "Chickens",
          uzman: "A crustacean that lives on land; its gill-derived breathing organs need moisture. It speeds up decomposition in the soil; when crowded it gnaws seedlings.",
          etk: ["Decomposition (soil respiration)", "Seedling damage (D)"]
        },
        sivri: {
          tak: "Insects \u203A Flies (Diptera) \u203A Mosquitoes",
          yer: "Larvae: microorganisms in water; adult females: blood; males: nectar",
          yenir: "Fish (larvae), frogs",
          uzman: "Its larvae develop in still water. It is reported to have been brought into the marsh model deliberately (D); fish limit the population by eating the larvae.",
          etk: ["Marsh food web"]
        },
        kaplumbaga: {
          tak: "Reptiles \u203A Turtles \u203A Tortoises (Testudinidae)",
          yer: "Fruit, leaves, flowers, fungi",
          yenir: "Nothing",
          uzman: "It is an ectotherm: it takes its body heat from the environment. Its metabolism is so slow that it tolerates low oxygen far better than mammals. It feeds the forest by spreading seeds.",
          etk: ["Seed dispersal"]
        },
        yilan: {
          tak: "Reptiles \u203A Squamates \u203A Colubrids (Colubridae)",
          yer: "Rodents, lizards, eggs",
          yenir: "Nothing",
          uzman: "A few meals a month are enough. With no rodents in the dome it would be expected to go short of food (I); the species in the dome is unknown (R).",
          etk: ["Hunts small vertebrates"]
        },
        kertenkele: {
          tak: "Reptiles \u203A Squamates \u203A Anoles (Dactyloidae)",
          yer: "Small insects",
          yenir: "Snakes",
          uzman: "It communicates by extending its throat fan (dewlap) and changes colour with light and temperature. By eating insects it puts pressure on ants and katydids.",
          etk: ["Insect hunting"]
        },
        mercan: {
          tak: "Cnidarians \u203A Corals \u203A Stony corals (Scleractinia)",
          yer: "Photosynthetic products of its symbiotic algae (zooxanthellae); plankton at night",
          yenir: "Parrotfish (in the wild)",
          uzman: 'The zooxanthellae algae in its tissue give it sugar, and the coral gives them shelter and nitrogen. When temperature and acidity rise it expels the algae (bleaching). Its skeleton is calcium carbonate: the lower the pH, the harder it is to build. In the dome the brain coral showed "white band" disease (D); even so the corals reproduced (D).',
          etk: ["Reef structure", "Shelter for fish"]
        },
        istakoz: {
          tak: "Crustaceans \u203A Decapods \u203A Spiny lobsters (Palinuridae)",
          yer: "Snails, mussels, sea urchins, detritus",
          yenir: "The crew (keystone-predator role)",
          uzman: "It has no claws; it makes sound by rubbing its antennae. A nocturnal hunter; in the dome the crew harvested it because it put too much pressure on the reef's small invertebrates (D).",
          etk: ["Hunts invertebrates"]
        },
        tetik: {
          tak: "Ray-finned fishes \u203A Triggerfishes (Balistidae)",
          yer: "Sea urchins, crabs, molluscs",
          yenir: "The crew",
          uzman: 'It locks the first spine of its dorsal fin with the second and wedges itself into crevices (the "trigger"). With its powerful jaws it breaks up the invertebrates on the coral; in the dome the crew fished it because it damaged the reef (D).',
          etk: ["Hunts invertebrates"]
        },
        phyto: {
          tak: "Arachnids \u203A Mites \u203A Phytoseiidae",
          yer: "Spider mites (specialist predator)",
          yenir: "Nothing",
          uzman: "A specialist predator of spider mites; it starves when its prey runs out. Egg hatching drops sharply at low humidity: clear losses around 60\u201365%, very low at ~50% (L); the dome's humidity below 45% therefore worked against it (I).",
          etk: ["Spider mite control"]
        },
        cucu: {
          tak: "Arachnids \u203A Mites \u203A Phytoseiidae",
          yer: "Thrips, mites, pollen",
          yenir: "Nothing",
          uzman: "A generalist predator; it can live on pollen when prey is scarce. One of the six predatory mites released in the dome (Amblyseius cucumeris) (D); does best at 70\u201380% humidity (L).",
          etk: ["Broad mite and thrips control"]
        }
      }, EK_CANLILAR_EN = {
        cirsir: {
          ad: "Cricket",
          grup: "insect",
          biyom: "Savanna, forest",
          tak: "Insects \u203A Orthoptera \u203A Crickets (Gryllidae)",
          yer: "Plants, detritus, small insects",
          gercek: "The crazy ant wiped out the crickets (D). They are mentioned among the night sounds (D).",
          uzman: "The males sing by rubbing a comb on their wings; the chirping rate rises with temperature (Dolbear's law)."
        },
        kurbaga: {
          ad: "Frog",
          lat: "Anura (representative)",
          grup: "amphibian",
          biyom: "Marsh, forest",
          tak: "Amphibians \u203A Frogs",
          yer: "Insects",
          gercek: "The crew mention frog calls at night (D); no species name.",
          uzman: "It also breathes through its skin, so it is very sensitive to humidity and water quality: an indicator of ecosystem health."
        },
        unlubit: {
          ad: "Mealybug",
          grup: "insect",
          biyom: "Farm",
          tak: "Insects \u203A Hemiptera \u203A Mealybugs (Pseudococcidae)",
          yer: "Plant sap",
          gercek: "One of the farm pests (D); brought under control with the Cryptolaemus ladybird (D).",
          uzman: "Its waxy white coat protects it from sprays; the honeydew it excretes attracts ants and feeds sooty moulds."
        },
        kriptolemus: {
          ad: "Mealybug destroyer (ladybird)",
          grup: "insect",
          biyom: "Farm",
          tak: "Insects \u203A Beetles \u203A Ladybirds (Coccinellidae)",
          yer: "Mealybugs (larvae and adults)",
          gercek: "The only successful biological control agent that held on for two years (D).",
          uzman: 'Native to Australia. Its larva, with its waxy white filaments, looks like its mealybug prey; this "disguise" reduces attacks by ants.'
        },
        nematod: {
          ad: "Root-knot nematode",
          grup: "worm",
          biyom: "Farm",
          tak: "Nematodes \u203A Meloidogynidae",
          yer: "Root cells",
          gercek: "One of the farm pests (D).",
          uzman: 'It enters the root and creates "giant cells"; galls form on the roots and water and nutrient uptake is disrupted.'
        },
        pythium: {
          ad: "Pythium (root rot)",
          grup: "oomycete",
          biyom: "Farm",
          tak: "Oomycetes (water moulds; not fungi)",
          yer: "Root tissue",
          gercek: "It caused root rot in wheat and sorghum (D).",
          uzman: "Its motile spores swim in water; it thrives in over-watered, oxygen-poor soils. It looks like a fungus but belongs to a lineage closer to algae."
        },
        yumusakmercan: {
          ad: "Soft corals",
          grup: "coral",
          biyom: "Ocean",
          tak: "Cnidarians \u203A Octocorals",
          yer: "Zooxanthellae products, plankton",
          gercek: "The October 1993 count found 123 soft coral colonies (D).",
          uzman: "Instead of a calcium carbonate skeleton it carries small lime needles (sclerites) in its tissue; in some species the sclerites partly buffer the effect of low pH, but that alone is no proof of resilience."
        }
      };
    }
  });

  // src/uzman-kartlar.js
  var BITKI_UZMAN, HAYVAN_UZMAN, EK_CANLILAR, init_uzman_kartlar = __esm({
    "src/uzman-kartlar.js"() {
      init_dil();
      init_uzman_kartlar_en();
      BITKI_UZMAN = {
        // ---------- tarım ----------
        tatlipatates: {
          ad: "Tatl\u0131 patates",
          lat: "Ipomoea batatas",
          aile: "Convolvulaceae (kahkaha\xE7i\xE7e\u011Figiller)",
          koken: "Orta ve G\xFCney Amerika tropikleri",
          biyom: "tarim",
          form: "S\xFCr\xFCnen \xE7ok y\u0131ll\u0131k sarma\u015F\u0131k; tek y\u0131ll\u0131k gibi yeti\u015Ftirilir",
          foto: "C3",
          boy: "G\xF6vde 1\u20134 m s\xFCr\xFCn\xFCr; yumru 0,1\u20131 kg",
          botanik: "Yenen k\u0131sm\u0131 g\xF6vde de\u011Fil, ni\u015Fasta depolayan \u015Fi\u015Fkin yan k\xF6kt\xFCr (k\xF6k yumrusu). K\u0131sa g\xFCn ve s\u0131cakl\u0131k yumru ba\u011Flamay\u0131 uyar\u0131r. Turuncu \xE7e\u015Fitler beta karotence \xE7ok zengindir. G\xF6vde \xE7eli\u011Fiyle kolay \xE7o\u011Fal\u0131r; tohumla \xE7o\u011Faltma \u0131slah d\u0131\u015F\u0131nda yap\u0131lmaz.",
          kubbe: "Kubbenin bir numaral\u0131 besini: iki y\u0131lda 2.765 kg, ki\u015Fi ba\u015F\u0131 g\xFCnde ~494 kcal (B). Yaprak ucu hem insana sebze hem ke\xE7iye yem oldu. Yass\u0131 akar beyaz patatesi y\u0131k\u0131nca ekip tatl\u0131 patatese y\xF6neldi (B).",
          bagli: ["S\u0131cakl\u0131k 20\u201330 \xB0C", "Gev\u015Fek, iyi drene toprak", "K\u0131sa g\xFCn (yumru)"],
          etkiler: ["Ke\xE7i (yaprak yemi)", "Ekibin kalorisi", "Toprak \xF6rt\xFCs\xFC (erozyonu azalt\u0131r)"],
          risk: "Yass\u0131 akar ve k\u0131rm\u0131z\u0131 \xF6r\xFCmcek; yaprak fazla hasat edilirse yumru k\xFC\xE7\xFCl\xFCr.",
          verim: "1. y\u0131l 2,25 kg/m\xB2, 2. y\u0131l 1,95 kg/m\xB2 (B)",
          dongu: "95\u2013120 g\xFCn (L)",
          isik: "600\u20131.000 \xB5mol m\u207B\xB2 s\u207B\xB9 (\xD6)"
        },
        patates: {
          ad: "Beyaz patates",
          lat: "Solanum tuberosum",
          aile: "Solanaceae (patl\u0131cangiller)",
          koken: "And Da\u011Flar\u0131 (Peru\u2013Bolivya)",
          biyom: "tarim",
          form: "Tek y\u0131ll\u0131k otsu bitki",
          foto: "C3",
          boy: "0,5\u20131 m",
          botanik: 'Yumru, toprak alt\u0131ndaki g\xF6vdenin (stolon) ucudur; "g\xF6z"ler g\xF6vde tomurcuklar\u0131d\u0131r. Serin geceler (15\u201320 \xB0C) yumru ba\u011Flamay\u0131 art\u0131r\u0131r; 25 \xB0C \xFCst\xFCnde verim d\xFC\u015Fer. I\u015F\u0131kta ye\u015Feren yumruda solanin birikir.',
          kubbe: "\u0130lk plan\u0131n ana besiniydi; yass\u0131 akar a\u011F\u0131r zarar verdi. \u0130ki y\u0131lda 240 kg, ki\u015Fi ba\u015F\u0131 g\xFCnde ~31 kcal (B).",
          bagli: ["Serin gece s\u0131cakl\u0131\u011F\u0131", "Gev\u015Fek toprak"],
          etkiler: ["Ekibin kalorisi"],
          risk: "Yass\u0131 akar, k\xFClleme; s\u0131cak kubbe havas\u0131 yumru ba\u011Flamay\u0131 zay\u0131flat\u0131r.",
          verim: "0,63 \u2192 1,42 kg/m\xB2 (B)",
          dongu: "105\u2013145 g\xFCn (L)",
          isik: "900\u20131.300 \xB5mol m\u207B\xB2 s\u207B\xB9 (L)"
        },
        pirinc: {
          ad: "Pirin\xE7",
          lat: "Oryza sativa",
          aile: "Poaceae (bu\u011Fdaygiller)",
          koken: "G\xFCney ve Do\u011Fu Asya",
          biyom: "tarim",
          form: "Tek y\u0131ll\u0131k su otu",
          foto: "C3",
          boy: "0,6\u20131,5 m",
          botanik: "G\xF6vdesi ve k\xF6klerindeki hava dokusu (aerenkima) oksijeni yapraktan k\xF6ke ta\u015F\u0131r; bu sayede su alt\u0131nda ya\u015Far. Kendine d\xF6llenir, b\xF6cek tozla\u015Fmas\u0131na ihtiya\xE7 duymaz. Su alt\u0131 topra\u011F\u0131 oksijensiz kal\u0131r; orada metan ve azot kayb\u0131 (denitrifikasyon) olur.",
          kubbe: "\u0130ki pirin\xE7 tarlas\u0131nda Azolla ve tilapyayla birlikte yeti\u015Fti. 0,29 \u2192 0,20 kg/m\xB2, ki\u015Fi ba\u015F\u0131 g\xFCnde ~168 kcal (B). Tarlada denitrifikasyon sorunu ya\u015Fand\u0131 (B). Bir ekip \xFCyesi pirin\xE7 harmanlarken yaraland\u0131 (B).",
          bagli: ["S\xFCrekli su", "G\xFC\xE7l\xFC \u0131\u015F\u0131k", "Azolla (azot)"],
          etkiler: ["Tilapya (g\xF6lge, bar\u0131nak)", "Ekibin kalorisi", "Metan ve N\u2082O kayna\u011F\u0131"],
          risk: "K\u0131\u015F \u0131\u015F\u0131\u011F\u0131nda verim d\xFC\u015Fer; su alt\u0131 topra\u011F\u0131nda gaz birikimi.",
          verim: "0,29 \u2192 0,20 kg/m\xB2 (B)",
          dongu: "90\u2013150 g\xFCn (L)",
          isik: "Belirsiz"
        },
        bugday: {
          ad: "Bu\u011Fday",
          lat: "Triticum aestivum",
          aile: "Poaceae (bu\u011Fdaygiller)",
          koken: "Bereketli Hilal (G\xFCneydo\u011Fu Anadolu dahil)",
          biyom: "tarim",
          form: "Tek y\u0131ll\u0131k tah\u0131l",
          foto: "C3",
          boy: "0,6\u20131,2 m",
          botanik: "Alt\u0131 tak\u0131m kromozomlu (hekzaploid) bir melezdir; ekmeklik niteli\u011Fini gl\xFCten proteinleri verir. Kendine d\xF6llenir. Ba\u015Faklanma s\u0131ras\u0131nda 30 \xB0C \xFCst\xFC s\u0131cakl\u0131k \xE7i\xE7ek k\u0131s\u0131rl\u0131\u011F\u0131na yol a\xE7ar.",
          kubbe: "Ekmek unu. 0,22 \u2192 0,14 kg/m\xB2, ki\u015Fi ba\u015F\u0131 g\xFCnde ~108 kcal (B). Kubbede 29,5 \xB0C alt\u0131nda tutulmaya \xE7al\u0131\u015F\u0131ld\u0131; Pythium k\xF6k \xE7\xFCr\xFCkl\xFC\u011F\xFC g\xF6r\xFCld\xFC (B). Elle harman \xE7ok emek istedi.",
          bagli: ["Serin b\xFCy\xFCme d\xF6nemi", "G\xFC\xE7l\xFC \u0131\u015F\u0131k"],
          etkiler: ["Ekmek", "Saman (hayvan altl\u0131\u011F\u0131)"],
          risk: "D\xFC\u015F\xFCk k\u0131\u015F \u0131\u015F\u0131\u011F\u0131, Pythium.",
          verim: "0,22 \u2192 0,14 kg/m\xB2 (B)",
          dongu: "120\u2013150 g\xFCn (L)",
          isik: "Belirsiz"
        },
        sorgum: {
          ad: "Sorgum (dar\u0131)",
          lat: "Sorghum bicolor",
          aile: "Poaceae (bu\u011Fdaygiller)",
          koken: "Kuzeydo\u011Fu Afrika",
          biyom: "tarim",
          form: "Tek y\u0131ll\u0131k tah\u0131l",
          foto: "C4",
          boy: "1\u20133 m",
          botanik: "C4 bitkisi: CO\u2082'yi \xF6nce d\xF6rt karbonlu bir asitte toplay\u0131p demet k\u0131n\u0131 h\xFCcrelerinde yo\u011Funla\u015Ft\u0131r\u0131r; bu y\xFCzden s\u0131cakta ve g\xFC\xE7l\xFC \u0131\u015F\u0131kta su ve azotu \xE7ok verimli kullan\u0131r. Kurakl\u0131kta yapraklar\u0131n\u0131 k\u0131v\u0131r\u0131p mumlu y\xFCzeyiyle su kayb\u0131n\u0131 azalt\u0131r.",
          kubbe: "Tavuk yemi ve un: 0,24 \u2192 0,17 kg/m\xB2, ki\u015Fi ba\u015F\u0131 g\xFCnde ~107 kcal (B). C4 oldu\u011Fu i\xE7in kubbenin y\xFCksek CO\u2082'sinden ve d\xFC\u015F\xFCk O\u2082'sinden C3 bitkileri kadar yararlanmad\u0131 (\xC7).",
          bagli: ["G\xFC\xE7l\xFC \u0131\u015F\u0131k", "S\u0131cakl\u0131k"],
          etkiler: ["Tavuk yemi", "Un"],
          risk: "Pythium, hamam b\xF6ce\u011Fi zarar\u0131, k\u0131\u015F \u0131\u015F\u0131\u011F\u0131.",
          verim: "0,24 \u2192 0,17 kg/m\xB2 (B)",
          dongu: "120\u2013130 g\xFCn (L)",
          isik: "\u22481.707 \xB5mol m\u207B\xB2 s\u207B\xB9 (\xD6)"
        },
        misir: {
          ad: "M\u0131s\u0131r",
          lat: "Zea mays",
          aile: "Poaceae (bu\u011Fdaygiller)",
          koken: "G\xFCney Meksika (teosinteden evcille\u015Ftirildi)",
          biyom: "tarim",
          temsili: !1,
          form: "Tek y\u0131ll\u0131k tah\u0131l",
          foto: "C4",
          boy: "1,5\u20133 m",
          botanik: "Erkek \xE7i\xE7ek (p\xFCsk\xFCl) tepede, di\u015Fi \xE7i\xE7ek (ko\xE7an) g\xF6vde yan\u0131ndad\u0131r; r\xFCzg\xE2rla tozla\u015F\u0131r. Her ipek tek bir taneye gider: tozla\u015Fma eksikse ko\xE7anda bo\u015F s\u0131ralar kal\u0131r.",
          kubbe: "Kubbeye tohumu getirilen \xFCr\xFCnlerden (B, ikincil). Verimi kaynaklarda ayr\u0131 verilmedi. R\xFCzg\xE2rs\u0131z kubbede tozla\u015Fmay\u0131 ekip elle sallayarak destekler (\xC7).",
          bagli: ["R\xFCzg\xE2r ya da elle tozla\u015Fma", "G\xFC\xE7l\xFC \u0131\u015F\u0131k"],
          etkiler: ["Tavuk yemi", "Un"],
          risk: "R\xFCzg\xE2rs\u0131z ortamda eksik tozla\u015Fma.",
          verim: "Kaynakta yok",
          dongu: "90\u2013120 g\xFCn (L)",
          isik: "Belirsiz"
        },
        yerfistigi: {
          ad: "Yer f\u0131st\u0131\u011F\u0131",
          lat: "Arachis hypogaea",
          aile: "Fabaceae (baklagiller)",
          koken: "G\xFCney Amerika (Bolivya\u2013Arjantin)",
          biyom: "tarim",
          form: "Tek y\u0131ll\u0131k baklagil",
          foto: "C3",
          boy: "0,3\u20130,5 m",
          botanik: "D\xF6llenmi\u015F \xE7i\xE7e\u011Fin sap\u0131 (ginofor) uzay\u0131p topra\u011Fa g\xF6m\xFCl\xFCr; bakla toprak alt\u0131nda olgunla\u015F\u0131r. K\xF6k\xFCndeki Bradyrhizobium bakterileriyle havadan azot ba\u011Flar.",
          kubbe: "Ana ya\u011F kayna\u011F\u0131: iki y\u0131lda 147 kg, ki\u015Fi ba\u015F\u0131 g\xFCnde ~146 kcal (B). Topra\u011Fa azot kazand\u0131rd\u0131.",
          bagli: ["Gev\u015Fek kumlu toprak", "Rizobyum bakterisi"],
          etkiler: ["Toprak azotu", "Ekibin ya\u011F ihtiyac\u0131"],
          risk: "Yass\u0131 akar, k\xF6k hastal\u0131klar\u0131.",
          verim: "\u0130ki y\u0131lda 147 kg (B)",
          dongu: "120\u2013150 g\xFCn (L)",
          isik: "Belirsiz"
        },
        lablab: {
          ad: "Lablab fasulyesi",
          lat: "Lablab purpureus",
          aile: "Fabaceae (baklagiller)",
          koken: "Afrika (Asya'da \xE7ok eski k\xFClt\xFCr)",
          biyom: "tarim",
          form: "\xC7ok y\u0131ll\u0131k sar\u0131l\u0131c\u0131 baklagil",
          foto: "C3",
          boy: "Sar\u0131larak 3\u20136 m",
          botanik: "Kurakl\u0131\u011Fa dayan\u0131kl\u0131, derin k\xF6kl\xFC bir baklagildir; azot ba\u011Flar. Olgun tohumlar pi\u015Firilmeden yenmemelidir (siyanojenik glikozit i\xE7erir).",
          kubbe: "Akar salg\u0131n\u0131ndan sonra ekibin bitkisel proteini oldu: iki y\u0131lda 144 kg, ki\u015Fi ba\u015F\u0131 g\xFCnde ~84 kcal (B). Yapraklar\u0131 ke\xE7i yemi.",
          bagli: ["Destek (s\u0131r\u0131k)", "Rizobyum"],
          etkiler: ["Ke\xE7i yemi", "Toprak azotu"],
          risk: "Akar; hamam b\xF6cekleri.",
          verim: "\u0130ki y\u0131lda 144 kg (B)",
          dongu: "\xC7e\u015Fide ba\u011Fl\u0131",
          isik: "\u22482.000 \xB5mol m\u207B\xB2 s\u207B\xB9 (\xD6)"
        },
        fasulye: {
          ad: "Fasulye",
          lat: "Phaseolus vulgaris",
          aile: "Fabaceae (baklagiller)",
          koken: "Orta ve G\xFCney Amerika",
          biyom: "tarim",
          form: "Tek y\u0131ll\u0131k baklagil",
          foto: "C3",
          boy: "Bodur 0,5 m; s\u0131r\u0131k 2\u20133 m",
          botanik: "Kendine d\xF6llenir; azot ba\u011Flar. Yaprak alt\u0131 k\u0131rm\u0131z\u0131 \xF6r\xFCmcek ve akarlara \xE7ok a\xE7\u0131kt\u0131r.",
          kubbe: 'Kahvalt\u0131da "bir kase fasulye" (B). Yass\u0131 akar fasulyeyi de yedi (B).',
          bagli: ["Rizobyum", "Il\u0131k hava"],
          etkiler: ["Protein", "Toprak azotu"],
          risk: "Yass\u0131 akar, k\u0131rm\u0131z\u0131 \xF6r\xFCmcek.",
          verim: "Kaynakta ayr\u0131 yok",
          dongu: "60\u201390 g\xFCn (L)",
          isik: "Belirsiz"
        },
        pancar: {
          ad: "Pancar",
          lat: "Beta vulgaris",
          aile: "Amaranthaceae (horozibi\u011Figiller)",
          koken: "Akdeniz k\u0131y\u0131lar\u0131 (yabani deniz pancar\u0131)",
          biyom: "tarim",
          form: "\u0130ki y\u0131ll\u0131k; birinci y\u0131l k\xF6k ve yaprak",
          foto: "C3",
          boy: "0,3\u20130,6 m",
          botanik: "Atas\u0131 tuzlu k\u0131y\u0131larda ya\u015Fad\u0131\u011F\u0131ndan tuza g\xF6rece dayan\u0131kl\u0131d\u0131r. K\u0131rm\u0131z\u0131 rengi betalain pigmentlerinden gelir. Yaprak (paz\u0131) ve k\xF6k ayn\u0131 bitkidir; yaprak fazla kopar\u0131l\u0131rsa k\xF6k k\xFC\xE7\xFCl\xFCr.",
          kubbe: "K\u0131\u015F \u0131\u015F\u0131\u011F\u0131nda en g\xFCvenilir \xFCr\xFCn. K\xF6k 760 kg, yaprak 432 kg (B); 2. y\u0131l yaprak verimi %76 d\xFC\u015Ft\xFC.",
          bagli: ["Serin hava", "Orta \u0131\u015F\u0131k"],
          etkiler: ["Sebze", "Ke\xE7i yemi (yaprak)"],
          risk: "A\u015F\u0131r\u0131 yaprak hasad\u0131.",
          verim: "K\xF6k 2,83 \u2192 2,20; yaprak 2,64 \u2192 0,63 kg/m\xB2 (B)",
          dongu: "60\u201390 g\xFCn (L)",
          isik: "Belirsiz"
        },
        biber: {
          ad: "Biber",
          lat: "Capsicum annuum",
          aile: "Solanaceae (patl\u0131cangiller)",
          koken: "Meksika",
          biyom: "tarim",
          form: "K\u0131sa \xF6m\xFCrl\xFC \xE7ok y\u0131ll\u0131k, tek y\u0131ll\u0131k yeti\u015Ftirilir",
          foto: "C3",
          boy: "0,4\u20131 m",
          botanik: "Ac\u0131l\u0131\u011F\u0131 kapsaisinden gelir; kendine d\xF6llenir ama titre\u015Fim (r\xFCzg\xE2r, ar\u0131) meyve tutumunu art\u0131r\u0131r.",
          kubbe: "Yass\u0131 akar\u0131n en \xE7ok zarar verdi\u011Fi \xFCr\xFCnlerden (B).",
          bagli: ["S\u0131cakl\u0131k", "Titre\u015Fim (tozla\u015Fma)"],
          etkiler: ["Sebze, C vitamini"],
          risk: "Yass\u0131 akar (yaprak k\u0131vr\u0131lmas\u0131).",
          verim: "Kaynakta yok",
          dongu: "90\u2013150 g\xFCn (L)",
          isik: "Belirsiz"
        },
        patlican: {
          ad: "Patl\u0131can",
          lat: "Solanum melongena",
          aile: "Solanaceae (patl\u0131cangiller)",
          koken: "Hindistan ve G\xFCneydo\u011Fu Asya",
          biyom: "tarim",
          form: "Tek y\u0131ll\u0131k yeti\u015Ftirilen \xE7ok y\u0131ll\u0131k",
          foto: "C3",
          boy: "0,5\u20131,2 m",
          botanik: 'S\u0131cak sever; \xE7i\xE7ekleri titre\u015Fimle (bombus "v\u0131z\u0131lt\u0131 tozla\u015Fmas\u0131") en iyi d\xF6llenir.',
          kubbe: "Yass\u0131 akar patl\u0131can\u0131 da yedi (B).",
          bagli: ["S\u0131cakl\u0131k", "Titre\u015Fim"],
          etkiler: ["Sebze"],
          risk: "Yass\u0131 akar, k\u0131rm\u0131z\u0131 \xF6r\xFCmcek.",
          verim: "Kaynakta yok",
          dongu: "100\u2013150 g\xFCn (L)",
          isik: "Belirsiz"
        },
        kabak: {
          ad: "Kabak",
          lat: "Cucurbita spp.",
          aile: "Cucurbitaceae (kabakgiller)",
          koken: "Amerika k\u0131tas\u0131",
          biyom: "tarim",
          temsili: !0,
          form: "Tek y\u0131ll\u0131k s\xFCr\xFCn\xFCc\xFC",
          foto: "C3",
          boy: "S\xFCrg\xFCn 2\u20135 m",
          botanik: "Erkek ve di\u015Fi \xE7i\xE7ekler ayr\u0131d\u0131r; \xE7i\xE7ekler genellikle sabah a\xE7\u0131l\u0131p ayn\u0131 g\xFCn kapan\u0131r. Polen a\u011F\u0131r ve yap\u0131\u015Fkand\u0131r, r\xFCzg\xE2rla ta\u015F\u0131nmaz: ar\u0131 ziyareti ya da el gerekir.",
          kubbe: "Tozla\u015Ft\u0131r\u0131c\u0131lar kaybolunca ekip kabak \xE7i\xE7eklerini f\u0131r\xE7ayla elle tozla\u015Ft\u0131rd\u0131 (B). T\xFCr ad\u0131 verilmedi\u011Fi i\xE7in cins d\xFCzeyinde.",
          bagli: ["Ar\u0131 ya da elle tozla\u015Fma"],
          etkiler: ["Sebze"],
          risk: "Tozla\u015Ft\u0131r\u0131c\u0131 yoksa meyve tutmaz; k\xFClleme.",
          verim: "Kaynakta yok",
          dongu: "50\u2013100 g\xFCn (L)",
          isik: "Belirsiz"
        },
        azolla: {
          ad: "Azolla (su e\u011Freltisi)",
          lat: "Azolla spp.",
          aile: "Salviniaceae",
          koken: "D\xFCnya geneli tatl\u0131 sular",
          biyom: "tarim",
          form: "Y\xFCzen k\xFC\xE7\xFCk e\u011Frelti",
          foto: "C3",
          boy: "1\u20132,5 cm",
          botanik: "Yaprak bo\u015Fluklar\u0131nda ya\u015Fayan siyanobakteri havadan azot ba\u011Flar (geleneksel ad\u0131 Anabaena azollae; s\u0131n\u0131fland\u0131rmas\u0131 yeniden ele al\u0131nd\u0131, Trichormus/Nostoc azollae adlar\u0131 da kullan\u0131l\u0131yor). Ortakl\u0131k bitkiye ku\u015Faklar boyu annesinden ge\xE7er. Uygun ko\u015Fulda birka\xE7 g\xFCnde ikiye katlanabilir.",
          kubbe: "Pirin\xE7 tarlas\u0131 ve havuzlarda azot kayna\u011F\u0131; tavuk ve tilapya yemi (B).",
          bagli: ["Durgun su", "Fosfor"],
          etkiler: ["Pirin\xE7 (azot)", "Tavuk ve tilapya (yem)"],
          risk: "Su y\xFCzeyini kaplay\u0131nca gece sudaki O\u2082'yi t\xFCketir.",
          verim: "2,9\u20135,8 g kuru madde/m\xB2/g\xFCn (L)",
          dongu: "S\xFCrekli",
          isik: "\u2248400 \xB5mol m\u207B\xB2 s\u207B\xB9 (L)"
        },
        // ---------- orman ----------
        leucaena: {
          ad: "Leucaena a\u011Fac\u0131",
          lat: "Leucaena leucocephala",
          aile: "Fabaceae (baklagiller)",
          koken: "G\xFCney Meksika ve Orta Amerika",
          biyom: "orman",
          form: "H\u0131zl\u0131 b\xFCy\xFCyen a\u011Fa\xE7",
          foto: "C3",
          boy: "5\u201320 m",
          botanik: 'Azot ba\u011Flayan "bak\u0131c\u0131" a\u011Fa\xE7: k\u0131sa s\xFCrede g\xF6lge yapar, yaprak d\xF6k\xFCm\xFCyle topra\u011F\u0131 besler. Yapraklar\u0131 mimozin i\xE7erir; gevi\u015F getirmeyenler i\xE7in zararl\u0131, gevi\u015F getirenlerde de i\u015Fkembede onu par\xE7alayan bakteri yoksa sorun yapar: ke\xE7ilere de s\u0131n\u0131rl\u0131 verilmelidir. Bir\xE7ok \xFClkede istilac\u0131d\u0131r.',
          kubbe: "Gen\xE7 ormana h\u0131zla \xFCst \xF6rt\xFC kurmak i\xE7in dikildi; 12\u201316 m'ye ula\u015F\u0131p cama dayand\u0131 ve kesilmesi gerekti (B).",
          bagli: ["I\u015F\u0131k", "Rizobyum"],
          etkiler: ["Alt katmanlara g\xF6lge", "Toprak azotu", "Karbon deposu"],
          risk: "Kubbe tavan\u0131na \xE7arpar; budama emek ister.",
          verim: "U/D",
          dongu: "\xC7ok y\u0131ll\u0131k",
          isik: "G\xF6lgede kapasite 19,6'dan 6,5'e d\xFC\u015Fer (\xD6)"
        },
        ceiba: {
          ad: "Kapok a\u011Fac\u0131",
          lat: "Ceiba pentandra",
          aile: "Malvaceae (ebeg\xFCmecigiller)",
          koken: "Orta ve G\xFCney Amerika, Bat\u0131 Afrika",
          biyom: "orman",
          temsili: !0,
          form: "Dev orman a\u011Fac\u0131",
          foto: "C3",
          boy: "Do\u011Fada 60\u201370 m",
          botanik: 'Orman\u0131n tepe katman\u0131n\u0131 a\u015Fan "\xE7\u0131k\u0131nt\u0131" a\u011Fa\xE7lardand\u0131r; payanda k\xF6kleri vard\u0131r. Do\u011Fal ortam\u0131nda \xE7i\xE7eklerini geceleri yarasalar tozla\u015Ft\u0131r\u0131r (kubbede yarasa yoktu); tohumlar\u0131n\u0131 saran pamuksu lif (kapok) suda batmaz.',
          kubbe: "Kubbe tavan\u0131 ~28 m oldu\u011Fundan b\xF6yle bir a\u011Fa\xE7 s\xFCrekli izlenmek ve budanmak zorundad\u0131r. Kubbede bulundu\u011Fu do\u011Frulanmad\u0131.",
          bagli: ["Nemli toprak", "Yarasa (tozla\u015Fma)"],
          etkiler: ["Nemli g\xF6lge mikroiklimi"],
          risk: "Boy s\u0131n\u0131r\u0131; tozla\u015Ft\u0131r\u0131c\u0131s\u0131 yok.",
          verim: "U/D",
          dongu: "\xC7ok y\u0131ll\u0131k",
          isik: "Belirsiz"
        },
        cecropia: {
          ad: "Cecropia",
          lat: "Cecropia peltata",
          aile: "Urticaceae (\u0131s\u0131rgangiller)",
          koken: "Tropikal Amerika",
          biyom: "orman",
          temsili: !0,
          form: "\xD6nc\xFC a\u011Fa\xE7",
          foto: "C3",
          boy: "10\u201320 m",
          botanik: "A\xE7\u0131lan \u0131\u015F\u0131k bo\u015Fluklar\u0131n\u0131 ilk dolduran \xF6nc\xFCd\xFCr. Do\u011Fal ortam\u0131nda i\xE7i bo\u015F g\xF6vdesinde Azteca kar\u0131ncalar\u0131 ya\u015Far (kubbede yoktu) ve a\u011Fac\u0131 ot\xE7ullardan korur; kar\u015F\u0131l\u0131\u011F\u0131nda a\u011Fa\xE7 onlara besin cisimcikleri verir.",
          kubbe: "R\xFCzg\xE2rs\u0131z ortamda a\u011Fa\xE7 g\xF6vdelerinin zay\u0131f kald\u0131\u011F\u0131 anlat\u0131l\u0131r (do\u011Frulanmad\u0131). Kubbede bulundu\u011Fu do\u011Frulanmad\u0131.",
          bagli: ["I\u015F\u0131k bo\u015Flu\u011Fu"],
          etkiler: ["H\u0131zl\u0131 karbon ba\u011Flama"],
          risk: "Zay\u0131f g\xF6vde, devrilme.",
          verim: "U/D",
          dongu: "\xC7ok y\u0131ll\u0131k",
          isik: "Belirsiz"
        },
        pachira: {
          ad: "Guyana kestanesi",
          lat: "Pachira aquatica",
          aile: "Malvaceae (ebeg\xFCmecigiller)",
          koken: "Orta ve G\xFCney Amerika sulak alanlar\u0131",
          biyom: "orman",
          temsili: !0,
          form: "Sulak alan a\u011Fac\u0131",
          foto: "C3",
          boy: "5\u201318 m",
          botanik: "Nehir kenar\u0131 ve ta\u015Fk\u0131n ormanlar\u0131nda ya\u015Far; geceleri a\xE7an b\xFCy\xFCk \xE7i\xE7eklerini yarasalar ziyaret eder. Tohumlar\u0131 kavrulup yenir.",
          kubbe: "Varzea (su kenar\u0131 orman\u0131) b\xF6lgesini temsil ediyor; kubbede bulundu\u011Fu do\u011Frulanmad\u0131.",
          bagli: ["Islak toprak"],
          etkiler: ["Orman\u2013batakl\u0131k ge\xE7i\u015Fi"],
          risk: "Yok denecek kadar az.",
          verim: "U/D",
          dongu: "\xC7ok y\u0131ll\u0131k",
          isik: "Belirsiz"
        },
        muz: {
          ad: "Muz",
          lat: "Musa AAA (Cavendish grubu)",
          aile: "Musaceae (muzgiller)",
          koken: "G\xFCneydo\u011Fu Asya ve Yeni Gine",
          biyom: "orman",
          form: "Dev otsu bitki (a\u011Fa\xE7 de\u011Fil)",
          foto: "C3",
          boy: "2\u20136 m",
          botanik: '"G\xF6vde" asl\u0131nda \xFCst \xFCste sar\u0131lm\u0131\u015F yaprak k\u0131nlar\u0131d\u0131r (yalanc\u0131 g\xF6vde). Yenilen muzlar tohumsuz ve k\u0131s\u0131rd\u0131r: tozla\u015Fmadan meyve ba\u011Flar (partenokarpi) ve yan s\xFCrg\xFCnle \xE7o\u011Fal\u0131r. Her yalanc\u0131 g\xF6vde bir kez meyve verip \xF6l\xFCr.',
          kubbe: "Ana tatland\u0131r\u0131c\u0131: iki y\u0131lda 2.171 kg, ki\u015Fi ba\u015F\u0131 g\xFCnde ~220 kcal (B). Zencefil ku\u015Fa\u011F\u0131nda ve tar\u0131mda yeti\u015Fti.",
          bagli: ["S\u0131cakl\u0131k >15 \xB0C", "Bol su"],
          etkiler: ["Ekibin \u015Fekeri", "Geni\u015F g\xF6lge"],
          risk: "Kom\u015Fu parselleri g\xF6lgeler; so\u011Fukta b\xFCy\xFCme durur.",
          verim: "\u0130ki y\u0131lda 2.171 kg (B)",
          dongu: "300\u2013365 g\xFCn (L)",
          isik: "\u2248778 \xB5mol m\u207B\xB2 s\u207B\xB9 (\xD6)"
        },
        papaya: {
          ad: "Papaya",
          lat: "Carica papaya",
          aile: "Caricaceae",
          koken: "G\xFCney Meksika ve Orta Amerika",
          biyom: "orman",
          form: "K\u0131sa \xF6m\xFCrl\xFC dallanmayan a\u011Fa\xE7\xE7\u0131k",
          foto: "C3",
          boy: "2\u201310 m",
          botanik: "Erkek, di\u015Fi ve erdi\u015Fi bireyleri vard\u0131r; meyve i\xE7in di\u015Fi ya da erdi\u015Fi bitki gerekir. Meyvesindeki papain proteini par\xE7alayan bir enzimdir. \u0130lk meyvesini 6\u20139 ayda verir.",
          kubbe: "\u0130ki y\u0131lda 1.216 kg (B). Tozla\u015Ft\u0131r\u0131c\u0131lar kaybolunca \xE7i\xE7ekleri elle tozla\u015Ft\u0131r\u0131ld\u0131 (B).",
          bagli: ["Tozla\u015Fma (b\xF6cek ya da el)", "S\u0131cakl\u0131k"],
          etkiler: ["C vitamini", "Ekibin meyvesi"],
          risk: "D\xFC\u015F\xFCk \u0131\u015F\u0131kta meyve tutumu azal\u0131r.",
          verim: "\u0130ki y\u0131lda 1.216 kg (B)",
          dongu: "\xC7ok y\u0131ll\u0131k",
          isik: "Belirsiz"
        },
        kahve: {
          ad: "Kahve",
          lat: "Coffea arabica",
          aile: "Rubiaceae (k\xF6kboyas\u0131giller)",
          koken: "Etiyopya da\u011F ormanlar\u0131",
          biyom: "orman",
          form: "Herdem ye\u015Fil \xE7al\u0131",
          foto: "C3",
          boy: "2\u20135 m (budanarak 2 m)",
          botanik: "G\xF6lge alt\u0131nda yeti\u015Fen bir orman alt\u0131 \xE7al\u0131s\u0131d\u0131r; kendine d\xF6llenir. Kafein yaprak ve tohumu b\xF6ceklere kar\u015F\u0131 korur. \u0130lk \xFCr\xFCn\xFC 3\u20134 y\u0131lda verir.",
          kubbe: "Ormandaki gen\xE7 a\u011Fa\xE7lar az verdi: birka\xE7 haftada bir, Pazar sabah\u0131 ki\u015Fi ba\u015F\u0131 bir fincan (B). Moralin sembol\xFC.",
          bagli: ["G\xF6lge", "Serin gece"],
          etkiler: ["Ekip morali"],
          risk: "Az \xFCr\xFCn, alan maliyeti.",
          verim: "\xC7ok az (B)",
          dongu: "\xC7ok y\u0131ll\u0131k",
          isik: "300\u2013700 \xB5mol m\u207B\xB2 s\u207B\xB9 (L)"
        },
        zencefil: {
          ad: "Zencefil",
          lat: "Zingiber officinale",
          aile: "Zingiberaceae (zencefilgiller)",
          koken: "G\xFCneydo\u011Fu Asya",
          biyom: "orman",
          form: "\xC7ok y\u0131ll\u0131k rizomlu ot",
          foto: "C3",
          boy: "0,6\u20131,2 m",
          botanik: "Yenen k\u0131s\u0131m toprak alt\u0131 g\xF6vdesidir (rizom). K\xFClt\xFCr formu nadiren tohum ba\u011Flar; rizom par\xE7as\u0131yla \xE7o\u011Fal\u0131r.",
          kubbe: 'Orman kenar\u0131ndaki "zencefil ku\u015Fa\u011F\u0131" muz, zencefil ve kanna ile kuruldu; orman\u0131 kuru savan havas\u0131ndan ve g\xFC\xE7l\xFC \u0131\u015F\u0131ktan korudu (B).',
          bagli: ["Yar\u0131 g\xF6lge", "Nem"],
          etkiler: ["Orman kenar\u0131 tamponu", "Baharat"],
          risk: "Rizom \xE7\xFCr\xFCkl\xFC\u011F\xFC.",
          verim: "Kaynakta yok",
          dongu: "8\u201310 ay (L)",
          isik: "Belirsiz"
        },
        kanna: {
          ad: "Kanna",
          lat: "Canna indica",
          aile: "Cannaceae",
          koken: "Tropikal Amerika",
          biyom: "orman",
          temsili: !0,
          form: "\xC7ok y\u0131ll\u0131k rizomlu ot",
          foto: "C3",
          boy: "1\u20132,5 m",
          botanik: 'Rizomu ni\u015Fastal\u0131d\u0131r (Andlarda "achira" olarak yenir). Tohumlar\u0131 o kadar serttir ki baz\u0131 yerlerde sa\xE7ma tanesi gibi kullan\u0131lm\u0131\u015Ft\u0131r.',
          kubbe: "Zencefil ku\u015Fa\u011F\u0131n\u0131n \xFCyesi (B). T\xFCr ad\u0131 verilmedi\u011Fi i\xE7in yayg\u0131n t\xFCr temsil\xEE.",
          bagli: ["Nem", "I\u015F\u0131k"],
          etkiler: ["Orman kenar\u0131 tamponu"],
          risk: "Az.",
          verim: "U/D",
          dongu: "\xC7ok y\u0131ll\u0131k",
          isik: "Belirsiz"
        },
        bambu: {
          ad: "Bambu",
          lat: "Bambusoideae (temsil\xEE)",
          aile: "Poaceae (bu\u011Fdaygiller)",
          koken: "Asya, Amerika, Afrika tropikleri",
          biyom: "orman",
          temsili: !0,
          form: "Odunsu dev ot",
          foto: "C3",
          boy: "3\u201320 m",
          botanik: "G\xF6vdeler bir mevsimde tam boyuna ula\u015F\u0131r, sonra yaln\u0131z sertle\u015Fir. Bir\xE7ok t\xFCr onlarca y\u0131lda bir topluca \xE7i\xE7ek a\xE7\u0131p \xF6l\xFCr.",
          kubbe: "Orman\u0131 savandan ay\u0131ran bambu tamponu kuruldu (B). T\xFCr ad\u0131 yok.",
          bagli: ["Su"],
          etkiler: ["R\xFCzg\xE2r ve \u0131\u015F\u0131k tamponu", "Yap\u0131 malzemesi"],
          risk: "Rizomla yay\u0131lma.",
          verim: "U/D",
          dongu: "\xC7ok y\u0131ll\u0131k",
          isik: "Belirsiz"
        },
        egrelti: {
          ad: "E\u011Frelti",
          lat: "Pteridophyta (temsil\xEE)",
          aile: "\xC7e\u015Fitli (e\u011Freltiler)",
          koken: "D\xFCnya geneli",
          biyom: "orman",
          temsili: !0,
          form: "\xC7i\xE7eksiz, sporla \xE7o\u011Falan bitki",
          foto: "C3",
          boy: "0,3\u20132 m (a\u011Fa\xE7 e\u011Freltileri 10 m)",
          botanik: "Tohum ve \xE7i\xE7ek yapmaz; yaprak alt\u0131ndaki spor keselerinden spor sa\xE7ar. Spordan \xE7\u0131kan k\xFC\xE7\xFCk kalp \u015Fekilli evre (protallus) d\xF6llenme i\xE7in su ister: bu y\xFCzden nemli orman taban\u0131n\u0131 sever.",
          kubbe: "Orman taban\u0131n\u0131n g\xF6lge seven bitkilerini temsil ediyor; t\xFCr listesi kaynaklarda yok.",
          bagli: ["G\xF6lge", "Y\xFCksek nem"],
          etkiler: ["Topra\u011F\u0131 \xF6rter, nemi tutar"],
          risk: "Kuruma.",
          verim: "U/D",
          dongu: "\xC7ok y\u0131ll\u0131k",
          isik: "D\xFC\u015F\xFCk"
        },
        sabahsefasi: {
          ad: "Sabah sefas\u0131",
          lat: "Ipomoea spp.",
          aile: "Convolvulaceae (kahkaha\xE7i\xE7e\u011Figiller)",
          koken: "Tropikal Amerika",
          biyom: "orman",
          form: "H\u0131zl\u0131 b\xFCy\xFCyen sar\u0131l\u0131c\u0131",
          foto: "C3",
          boy: "S\xFCrg\xFCn 3\u201310 m",
          botanik: "Tatl\u0131 patatesin yak\u0131n akrabas\u0131d\u0131r. G\xF6vde ucu destek bulana dek daire \xE7izerek d\xF6ner (sirkumnutasyon); bulunca sar\u0131l\u0131r. \xC7i\xE7ekleri sabah a\xE7\u0131p \xF6\u011Fleden sonra kapan\u0131r.",
          kubbe: "Orman\u0131 ve savan\u0131 sard\u0131; ekip haftalarca elle kesti (B). \xC7ok karbon ba\u011Flar ama a\u011Fa\xE7lar\u0131 g\xF6lgeler.",
          bagli: ["I\u015F\u0131k", "Destek"],
          etkiler: ["A\u011Fa\xE7lar\u0131 ve otlar\u0131 g\xF6lgeler", "H\u0131zl\u0131 karbon ba\u011Flama"],
          risk: "\u0130stila; budama emek ister.",
          verim: "U/D",
          dongu: "T\xFCre ba\u011Fl\u0131",
          isik: "Belirsiz"
        },
        carkifelek: {
          ad: "\xC7ark\u0131felek",
          lat: "Passiflora spp.",
          aile: "Passifloraceae",
          koken: "Tropikal Amerika",
          biyom: "orman",
          form: "S\xFCl\xFCkle t\u0131rmanan sarma\u015F\u0131k",
          foto: "C3",
          boy: "S\xFCrg\xFCn 5\u201310 m",
          botanik: "Karma\u015F\u0131k \xE7i\xE7ek yap\u0131s\u0131 b\xFCy\xFCk ar\u0131lar\u0131 ve sinekku\u015Flar\u0131n\u0131 \xE7eker. Yapraklar\u0131ndaki siyanojenik maddeler ot\xE7ullar\u0131 cayd\u0131r\u0131r; Heliconius kelebekleri bu savunmay\u0131 a\u015Fabilen uzman ot\xE7ullar\u0131d\u0131r.",
          kubbe: "Sabah sefas\u0131yla birlikte kanopiyi sard\u0131 (B). Meyvesi yenir.",
          bagli: ["I\u015F\u0131k", "Tozla\u015Ft\u0131r\u0131c\u0131 (meyve i\xE7in)"],
          etkiler: ["Kanopiyi g\xF6lgeler"],
          risk: "\u0130stila.",
          verim: "U/D",
          dongu: "T\xFCre ba\u011Fl\u0131",
          isik: "\u2248420 \xB5mol m\u207B\xB2 s\u207B\xB9 (\xD6)"
        },
        // ---------- savan ----------
        savanotu: {
          ad: "Savan otu",
          lat: "Hyparrhenia rufa (temsil\xEE)",
          aile: "Poaceae (bu\u011Fdaygiller)",
          koken: "Tropikal Afrika",
          biyom: "savan",
          temsili: !0,
          form: "\xC7ok y\u0131ll\u0131k \xF6bek otu",
          foto: "C4",
          boy: "0,6\u20132,5 m",
          botanik: "C4 otlar\u0131n\u0131n \xE7o\u011Fu s\u0131cak, g\xFC\xE7l\xFC \u0131\u015F\u0131kl\u0131 ve mevsimsel kurak yerlerde bask\u0131nd\u0131r. Yang\u0131na uyumludur: b\xFCy\xFCme noktalar\u0131 toprak y\xFCz\xFCne yak\u0131nd\u0131r, yan\u0131nca yeniden s\xFCrer.",
          kubbe: "Ekip CO\u2082'yi d\xFC\u015F\xFCrmek i\xE7in savan otunu bi\xE7ip kuru depolad\u0131 (B). T\xFCr ad\u0131 kaynaklarda yok.",
          bagli: ["G\xFC\xE7l\xFC \u0131\u015F\u0131k", "S\u0131cakl\u0131k"],
          etkiler: ["Karbon deposu (bi\xE7ilince)", "\xC7ekirge ve kar\u0131nca ya\u015Fam alan\u0131"],
          risk: "Sarma\u015F\u0131klar bast\u0131r\u0131r.",
          verim: "U/D",
          dongu: "\xC7ok y\u0131ll\u0131k",
          isik: "Belirsiz"
        },
        akasya: {
          ad: "Akasya",
          lat: "Vachellia / Acacia spp. (temsil\xEE)",
          aile: "Fabaceae (baklagiller)",
          koken: "Afrika ve Avustralya savanlar\u0131",
          biyom: "savan",
          temsili: !0,
          form: "Tek t\xFCk duran a\u011Fa\xE7",
          foto: "C3",
          boy: "5\u201315 m",
          botanik: 'Azot ba\u011Flar; dikenler ve tanen ot\xE7ullar\u0131 cayd\u0131r\u0131r. Afrika t\xFCrlerinin \xE7o\u011Fu bug\xFCn Vachellia cinsine aktar\u0131ld\u0131; "Acacia" ad\u0131 Avustralya t\xFCrlerinde kald\u0131.',
          kubbe: "Savan a\u011Fa\xE7lar\u0131n\u0131 temsil ediyor; t\xFCr listesi kaynaklarda yok.",
          bagli: ["I\u015F\u0131k"],
          etkiler: ["Toprak azotu", "G\xF6lge"],
          risk: "Az.",
          verim: "U/D",
          dongu: "\xC7ok y\u0131ll\u0131k",
          isik: "Belirsiz"
        },
        // ---------- bataklık ----------
        mangrov: {
          ad: "K\u0131rm\u0131z\u0131 mangrov",
          lat: "Rhizophora mangle",
          aile: "Rhizophoraceae",
          koken: "Atlantik tropikal k\u0131y\u0131lar\u0131 (Florida dahil)",
          biyom: "bataklik",
          form: "Tuzlu su a\u011Fac\u0131",
          foto: "C3",
          boy: "3\u201310 m (kubbede birka\xE7 metre)",
          botanik: "Payanda k\xF6kleri \xE7amuru tutar; k\xF6k zar\u0131 tuzun \xE7o\u011Funu s\xFCzer. Tohum a\u011Fa\xE7tayken \xE7imlenir (canl\u0131 do\u011Furganl\u0131k): m\u0131zrak gibi fide d\xFC\u015F\xFCp \xE7amura saplan\u0131r ya da suda aylarca y\xFCzer.",
          kubbe: "Florida Everglades modeli batakl\u0131kta tutundu (B). Batakl\u0131k 600'den fazla t\xFCrle modellenmi\u015Fti (B).",
          bagli: ["Gelgit benzeri su de\u011Fi\u015Fimi", "Tuz dengesi"],
          etkiler: ["Sediment ve karbon deposu", "Bal\u0131k yavrusu bar\u0131na\u011F\u0131"],
          risk: "Tuzluluk ve sediment oksijensizli\u011Fi.",
          verim: "U/D",
          dongu: "\xC7ok y\u0131ll\u0131k",
          isik: "\u2264500 \xB5mol m\u207B\xB2 s\u207B\xB9 (\xD6)"
        },
        susumbulu: {
          ad: "Su s\xFCmb\xFCl\xFC",
          lat: "Pontederia crassipes (eski ad\u0131 Eichhornia crassipes)",
          aile: "Pontederiaceae",
          koken: "Amazon havzas\u0131",
          biyom: "bataklik",
          form: "Y\xFCzen \xE7ok y\u0131ll\u0131k",
          foto: "C3",
          boy: "0,1\u20131 m",
          botanik: "\u015Ei\u015Fkin yaprak saplar\u0131 i\xE7indeki hava dokusu onu y\xFCzd\xFCr\xFCr. Yan s\xFCrg\xFCnlerle birka\xE7 haftada ikiye katlan\u0131r; do\u011Fada d\xFCnyan\u0131n en istilac\u0131 su bitkilerinden biridir.",
          kubbe: "At\u0131k su batakl\u0131\u011F\u0131nda suyu s\xFCzd\xFC (B, Test Mod\xFCl\xFC). Fazlas\u0131 hasat edilip hayvan yemi oldu.",
          bagli: ["Besince zengin su"],
          etkiler: ["Su ar\u0131tma", "Hayvan yemi"],
          risk: "A\u015F\u0131r\u0131 \xE7o\u011Falma; \xE7\xFCr\xFCy\xFCnce O\u2082 t\xFCketir.",
          verim: "U/D",
          dongu: "S\xFCrekli",
          isik: "Belirsiz"
        },
        // ---------- çöl ----------
        kaktus: {
          ad: "Kakt\xFCs ve agav",
          lat: "Opuntia / Agave (temsil\xEE)",
          aile: "Cactaceae / Asparagaceae",
          koken: "Amerika \xE7\xF6lleri (Baja California dahil)",
          biyom: "col",
          temsili: !0,
          form: "Etli g\xF6vdeli / etli yaprakl\u0131 kurak\xE7\u0131l",
          foto: "CAM",
          boy: "0,3\u20133 m",
          botanik: "CAM fotosentezi: stomalar gece a\xE7\u0131l\u0131r, CO\u2082 malik asit olarak depolan\u0131r; g\xFCnd\xFCz stomalar kapal\u0131yken \u0131\u015F\u0131kla \u015Fekere \xE7evrilir. B\xF6ylece ayn\u0131 karbon i\xE7in C3 bitkilerine g\xF6re birka\xE7 kat (kabaca 3\u20136 kat) daha az su harcar; oran t\xFCre ve ko\u015Fula ba\u011Fl\u0131d\u0131r.",
          kubbe: "\xC7\xF6l beklenenden nemli kald\u0131; kakt\xFCs a\u011F\u0131rl\u0131kl\u0131 olmaktan \xE7\u0131k\u0131p \xE7al\u0131l\u0131k k\u0131y\u0131 bitki \xF6rt\xFCs\xFCne d\xF6nd\xFC (B).",
          bagli: ["Kuru hava", "Drene toprak"],
          etkiler: ["Gece CO\u2082 al\u0131m\u0131"],
          risk: "Nemde \xE7\xFCr\xFCme.",
          verim: "U/D",
          dongu: "\xC7ok y\u0131ll\u0131k",
          isik: "U/D"
        },
        buzbitkisi: {
          ad: "Buz bitkisi",
          lat: "Mesembryanthemum crystallinum",
          aile: "Aizoaceae",
          koken: "G\xFCney Afrika, Akdeniz, Baja k\u0131y\u0131lar\u0131",
          biyom: "col",
          temsili: !0,
          form: "Tek y\u0131ll\u0131k etli ot",
          foto: "C3 \u2192 CAM",
          boy: "0,1\u20130,3 m",
          botanik: "Kurakl\u0131k ya da tuz stresinde C3'ten CAM'e ge\xE7ebilen az say\u0131daki bitkidendir (fak\xFCltatif CAM); fotosentez ara\u015Ft\u0131rmalar\u0131n\u0131n model t\xFCr\xFC. Yapra\u011F\u0131ndaki su kesecikleri buz kristali gibi parlar.",
          kubbe: "Sis \xE7\xF6l\xFCn\xFCn k\u0131y\u0131 bitkilerini temsil ediyor; kubbede bulundu\u011Fu do\u011Frulanmad\u0131.",
          bagli: ["Tuzlu, kuru toprak"],
          etkiler: ["Toprak tuzunu biriktirir"],
          risk: "Nem.",
          verim: "U/D",
          dongu: "Tek y\u0131ll\u0131k",
          isik: "U/D"
        },
        // ---------- okyanus ----------
        alg: {
          ad: "Resif alg hal\u0131s\u0131",
          lat: "Kar\u0131\u015F\u0131k turf algleri",
          aile: "Ye\u015Fil, k\u0131rm\u0131z\u0131 ve kahverengi algler; siyanobakteriler",
          koken: "Karayip resifleri",
          biyom: "okyanus",
          form: "K\u0131sa \xE7im gibi alg \xF6rt\xFCs\xFC",
          foto: "Su i\xE7i C3 / CO\u2082 yo\u011Funla\u015Ft\u0131r\u0131c\u0131",
          boy: "Birka\xE7 mm\u2013cm",
          botanik: "\xC7o\u011Fu alg sudaki bikarbonat\u0131 da kullanabilir (karbon yo\u011Funla\u015Ft\u0131rma mekanizmas\u0131). H\u0131zl\u0131 b\xFCy\xFCr, otlayan bal\u0131k ve kirpiler olmazsa mercan\u0131n \xFCst\xFCn\xFC kaplar.",
          kubbe: "Alg hal\u0131s\u0131 ar\u0131t\u0131c\u0131lar\u0131nda sudan azot ve fosfor al\u0131p kaz\u0131nd\u0131 (B). Ekip mercan \xFCst\xFCndeki algi elle temizledi (B).",
          bagli: ["I\u015F\u0131k", "Besin tuzlar\u0131"],
          etkiler: ["Su kalitesi", "Mercanla rekabet", "G\xFCnd\xFCz O\u2082, gece CO\u2082"],
          risk: "Gece solunumu, pH dalgalanmas\u0131.",
          verim: "U/D",
          dongu: "S\xFCrekli",
          isik: "Belirsiz"
        },
        // ---------- meyve bahçesi ----------
        narenciye: {
          ad: "Narenciye",
          lat: "Citrus spp.",
          aile: "Rutaceae (sedefotugiller)",
          koken: "G\xFCneydo\u011Fu Asya ve Himalaya etekleri",
          biyom: "tarim",
          form: "Herdem ye\u015Fil k\xFC\xE7\xFCk a\u011Fa\xE7",
          foto: "C3",
          boy: "3\u20138 m",
          botanik: "\xC7o\u011Fu k\xFClt\xFCr \xE7e\u015Fidi melezdir ve a\u015F\u0131yla \xE7o\u011Falt\u0131l\u0131r. Meyve tutumu ve renklenme i\xE7in g\xFC\xE7l\xFC \u0131\u015F\u0131k ve serin gece ister.",
          kubbe: "~172 m\xB2'lik meyve bah\xE7esinde yap\u0131n\u0131n g\xF6lgesi y\xFCz\xFCnden pek tutmad\u0131 (B).",
          bagli: ["G\xFC\xE7l\xFC \u0131\u015F\u0131k"],
          etkiler: ["C vitamini"],
          risk: "G\xF6lge, unlu bit.",
          verim: "Az (B)",
          dongu: "\xC7ok y\u0131ll\u0131k",
          isik: "Belirsiz"
        }
      }, HAYVAN_UZMAN = {
        keci: {
          tak: "Memeliler \u203A \xC7ift toynakl\u0131lar \u203A Bo\u015Fboynuzlugiller (Bovidae)",
          yer: 'Yaprak, ot, sap; se\xE7ici "dalc\u0131" ot\xE7ul',
          yenir: "Ekip (6 o\u011Flak et i\xE7in)",
          uzman: "D\xF6rt b\xF6lmeli midesiyle (i\u015Fkembe) sel\xFClozu mikroplar arac\u0131l\u0131\u011F\u0131yla sindirir; i\u015Fkembede metan \xFCretilir. Ke\xE7i ot de\u011Fil yaprak ve dal se\xE7er, bu y\xFCzden kubbede budama art\u0131klar\u0131 ve tatl\u0131 patates yapra\u011F\u0131yla iyi beslendi.",
          etk: ["S\xFCt \u2192 ekip", "G\xFCbre \u2192 kompost", "Budama art\u0131\u011F\u0131 t\xFCketimi"]
        },
        tavuk: {
          tak: "Ku\u015Flar \u203A Tavukgiller (Phasianidae)",
          yer: "Tohum, ye\u015Fillik, b\xF6cek; her \u015Feyi yer",
          yenir: "Ekip",
          uzman: "Yumurtlama g\xFCn uzunlu\u011Funa ba\u011Fl\u0131d\u0131r: k\u0131sa g\xFCnlerde azal\u0131r (yayg\u0131n uygulama 14\u201316 saat \u0131\u015F\u0131k; kesin e\u015Fik \u0131rka ve ya\u015Fa g\xF6re de\u011Fi\u015Fir). Kubbede cam\u0131n kesti\u011Fi \u0131\u015F\u0131k ve k\u0131\u015F bulutlar\u0131 yumurtan\u0131n neden az oldu\u011Funu a\xE7\u0131klayabilir (\xC7). Tavuklar hamam b\xF6ce\u011Fi ve tespih b\xF6ce\u011Fi t\xFCketerek zararl\u0131 kontrol\xFCne katk\u0131 yapt\u0131.",
          etk: ["B\xF6cek kontrol\xFC", "G\xFCbre", "Yumurta \u2192 ekip"]
        },
        domuz: {
          tak: "Memeliler \u203A \xC7ift toynakl\u0131lar \u203A Domuzgiller (Suidae)",
          yer: "Her \u015Feyi yer (art\u0131klar, k\xF6kler)",
          yenir: "Ekip",
          uzman: "Ossabaw \u0131rk\u0131 bir adada yar\u0131 yabani ya\u015Fam\u0131\u015F, ya\u011F depolamaya genetik e\u011Filimli bir domuzdur. Mutfak art\u0131\u011F\u0131n\u0131 de\u011Ferlendirir ama insanla ayn\u0131 besinler i\xE7in yar\u0131\u015F\u0131r; kalori k\u0131tl\u0131\u011F\u0131nda bu y\xFCzden ilk \xE7\u0131kar\u0131lan hayvan oldu.",
          etk: ["Mutfak art\u0131\u011F\u0131 \u2192 et", "Ekiple besin rekabeti"]
        },
        tilapya: {
          tak: "I\u015F\u0131nsal y\xFCzge\xE7liler \u203A \xC7iklitgiller (Cichlidae)",
          yer: "Alg, Azolla, d\xF6k\xFCnt\xFC",
          yenir: "Ekip",
          uzman: "Nil tilapyas\u0131nda di\u015Fi yumurtalar\u0131 a\u011Fz\u0131nda ta\u015F\u0131r (a\u011F\u0131zda kulu\xE7ka; b\xFCt\xFCn tilapyalarda de\u011Fil). D\xFC\u015F\xFCk oksijene dayan\u0131kl\u0131d\u0131r (s\u0131cakl\u0131\u011Fa ba\u011Fl\u0131); solunga\xE7lar\u0131yla y\xFCzeydeki ince oksijenli tabakay\u0131 kullanabilir. Pirin\xE7 tarlas\u0131nda b\xF6cek larvas\u0131 ve alg yiyerek tarlay\u0131 temizler.",
          etk: ["Pirin\xE7 tarlas\u0131 temizli\u011Fi", "Protein \u2192 ekip"]
        },
        galago: {
          tak: "Memeliler \u203A Primatlar \u203A Galagogiller",
          yer: "B\xF6cek, a\u011Fa\xE7 zamk\u0131, meyve",
          yenir: "Yok",
          uzman: "Gececil, iri g\xF6zl\xFC ve \xE7ok iyi s\u0131\xE7rayan k\xFC\xE7\xFCk primatlard\u0131r; bacak kaslar\u0131 v\xFCcut a\u011F\u0131rl\u0131\u011F\u0131na g\xF6re memelilerin en g\xFC\xE7l\xFClerindendir. Kubbede i\xE7eride yavrulad\u0131lar (B). Gece b\xF6cek avlayarak \xE7ekirge ve hamam b\xF6ce\u011Fi n\xFCfusuna k\xFC\xE7\xFCk bir bask\u0131 yaparlar (\xC7).",
          etk: ["B\xF6cek av\u0131", "Ekip morali"]
        },
        sinekkusu: {
          tak: "Ku\u015Flar \u203A Sinekku\u015Fugiller (Trochilidae)",
          yer: "\xC7i\xE7ek nektar\u0131, k\xFC\xE7\xFCk b\xF6cekler",
          yenir: "Yok",
          uzman: "Metabolizmas\u0131 ku\u015Flar\u0131n en h\u0131zl\u0131s\u0131d\u0131r; gece enerji korumak i\xE7in v\xFCcut \u0131s\u0131s\u0131n\u0131 d\xFC\u015F\xFCr\xFCp uyu\u015Fuklu\u011Fa (torpor) girer. S\xFCrekli \xE7i\xE7ek nektar\u0131 gerekir: kubbede \xE7i\xE7ek bollu\u011Fu d\xFC\u015F\xFCnce ya\u015Fayamad\u0131lar (B).",
          etk: ["Tozla\u015Fma"]
        },
        ari: {
          tak: "B\xF6cekler \u203A Zar kanatl\u0131lar \u203A Ar\u0131giller (Apidae)",
          yer: "Nektar ve polen",
          yenir: "Yok",
          uzman: `Tarlac\u0131 ar\u0131lar y\xF6n bulmak i\xE7in g\xFCne\u015Fin konumunu, UV ve g\xF6ky\xFCz\xFCn\xFCn polarize \u0131\u015F\u0131k desenini kullan\u0131r. UV'nin %99'unu kesen cam\u0131n bu pusulay\u0131 bozmas\u0131 deney sonras\u0131 yaz\u0131larda \xF6ne s\xFCr\xFClen ba\u015Fl\u0131ca a\xE7\u0131klamad\u0131r; kubbede do\u011Frudan \xF6l\xE7\xFClmedi. Koloni 34\u201335 \xB0C'de tutulan bir "s\xFCper organizma"d\u0131r.`,
          etk: ["Tozla\u015Fma (papaya, kabak, meyve)", "Bal"]
        },
        karinca: {
          tak: "B\xF6cekler \u203A Zar kanatl\u0131lar \u203A Kar\u0131ncagiller (Formicidae)",
          yer: "Her \u015Feyi yer; yaprak biti ve unlu bit salg\u0131s\u0131 (ball\u0131 madde)",
          yenir: "Az",
          uzman: "\xC7ok krali\xE7eli koloniler kurar ve yuva b\xF6l\xFCnerek yay\u0131l\u0131r; d\xFCnyan\u0131n en yayg\u0131n istilac\u0131 kar\u0131ncalar\u0131ndand\u0131r. Ball\u0131 madde i\xE7in yaprak biti ve unlu bitleri avc\u0131lardan korur; bu y\xFCzden zararl\u0131lar\u0131 dolayl\u0131 olarak art\u0131rabilir.",
          etk: ["Di\u011Fer kar\u0131nca, \xE7ekirge ve c\u0131rc\u0131rlar\u0131 yok etti (B)", "Unlu bit ve yaprak bitini korur"]
        },
        hamam: {
          tak: "B\xF6cekler \u203A Hamamb\xF6ce\u011Filer (Blattodea)",
          yer: "\xC7\xFCr\xFCk\xE7\xFCl; her \u015Feyi yer",
          yenir: "Tavuk (tuzakla)",
          uzman: "S\u0131cak, nemli ve bol art\u0131kl\u0131 ortamlarda patlama yapar; yumurta kesesi (ooteka) yumurtalar\u0131 kurumaya kar\u015F\u0131 korur. Kubbede bitkisel ya\u011F spreyinin onlar\u0131 yapraklara \xE7ekti\u011Fi g\xF6r\xFCld\xFC (B).",
          etk: ["\xDCr\xFCn zarar\u0131 (gen\xE7 s\xFCrg\xFCn)", "Tavuk yemi"]
        },
        katydid: {
          tak: "B\xF6cekler \u203A D\xFCz kanatl\u0131lar \u203A \xC7al\u0131 \xE7ekirgeleri (Tettigoniidae)",
          yer: "Yaprak, baz\u0131lar\u0131 b\xF6cek",
          yenir: "Galago, kertenkele",
          uzman: "Erkekler kanatlar\u0131n\u0131 s\xFCrterek \xF6ter; gece seslerinin b\xFCy\xFCk k\u0131sm\u0131 onlardand\u0131r. Kubbede say\u0131lar\u0131 patlad\u0131 (B), ama \xE7\u0131lg\u0131n kar\u0131nca baz\u0131 \xE7ekirgeleri yok etti (B).",
          etk: ["Yaprak t\xFCketimi", "Gece sesi"]
        },
        broad: {
          tak: "\xD6r\xFCmce\u011Fimsiler \u203A Akarlar \u203A Tarsonemidae",
          yer: "Gen\xE7 yaprak ve tomurcuk \xF6zsuyu",
          yenir: "Avc\u0131 akarlar",
          uzman: "G\xF6zle g\xF6r\xFClmeyecek kadar k\xFC\xE7\xFCkt\xFCr (~0,2 mm). T\xFCk\xFCr\xFC\u011F\xFCndeki maddeler yapra\u011F\u0131 k\u0131v\u0131r\u0131r ve sertle\u015Ftirir. Erkek, olgunla\u015Fmam\u0131\u015F di\u015Fiyi ta\u015F\u0131yarak yeni s\xFCrg\xFCnlere g\xF6t\xFCr\xFCr; bu y\xFCzden salg\u0131n h\u0131zla yay\u0131l\u0131r.",
          etk: ["Beyaz patates, tatl\u0131 patates, fasulye, biber, patl\u0131can zarar\u0131 (B)"]
        },
        tetra: {
          tak: "\xD6r\xFCmce\u011Fimsiler \u203A Akarlar \u203A Tetranychidae",
          yer: "Yaprak h\xFCcresi i\xE7eri\u011Fi",
          yenir: "Phytoseiulus avc\u0131 akar\u0131",
          uzman: "Kuru ve s\u0131cak havada \xE7o\u011Fal\u0131r; yaprak alt\u0131n\u0131 a\u011F ile kaplar. Su ile y\u0131kama ve nemi art\u0131rma kubbede i\u015Fe yarad\u0131 (B). Pestisitlere h\u0131zla diren\xE7 kazan\u0131r.",
          etk: ["Yaprak sararmas\u0131, verim kayb\u0131"]
        },
        ugur: {
          tak: "B\xF6cekler \u203A K\u0131n kanatl\u0131lar \u203A U\u011Fur b\xF6ce\u011Figiller (Coccinellidae)",
          yer: "Yaprak biti, unlu bit",
          yenir: "Yok",
          uzman: 'Kubbede unlu bite kar\u015F\u0131 sal\u0131nan ve iki y\u0131l tutunan tek ba\u015Far\u0131l\u0131 avc\u0131 Cryptolaemus montrouzieri ("unlu bit avc\u0131s\u0131") idi (B). Oyundaki model yaprak biti avc\u0131s\u0131 Hippodamia convergens de\u011Ferleriyle kuruldu (T); ger\xE7ek t\xFCr farkl\u0131, d\xFCzeltme sonraki kalibrasyona not edildi.',
          etk: ["Unlu bit ve yaprak biti kontrol\xFC"]
        },
        tespih: {
          tak: "Kabuklular \u203A E\u015Fayakl\u0131lar (Isopoda)",
          yer: "\xC7\xFCr\xFCyen bitki, gen\xE7 fide",
          yenir: "Tavuk",
          uzman: "Karada ya\u015Fayan bir kabuklu; solunga\xE7 k\xF6kenli solunum organlar\u0131 nem ister. Topraktaki ayr\u0131\u015Fmay\u0131 h\u0131zland\u0131r\u0131r; kalabal\u0131kla\u015F\u0131nca fideleri kemirir.",
          etk: ["Ayr\u0131\u015Fma (toprak solunumu)", "Fide zarar\u0131 (B)"]
        },
        sivri: {
          tak: "B\xF6cekler \u203A \u0130ki kanatl\u0131lar \u203A Sivrisinekgiller",
          yer: "Larva: sudaki mikroorganizma; di\u015Fi ergin: kan; erkek: nektar",
          yenir: "Bal\u0131k (larva), kurba\u011Fa",
          uzman: "Larvas\u0131 durgun suda geli\u015Fir. Batakl\u0131k modeline bilerek al\u0131nd\u0131\u011F\u0131 belirtiliyor (B); bal\u0131klar larvalar\u0131 t\xFCketerek n\xFCfusu s\u0131n\u0131rlar.",
          etk: ["Batakl\u0131k besin a\u011F\u0131"]
        },
        kaplumbaga: {
          tak: "S\xFCr\xFCngenler \u203A Kaplumba\u011Falar \u203A Kara kaplumba\u011Fagiller",
          yer: "Meyve, yaprak, \xE7i\xE7ek, mantar",
          yenir: "Yok",
          uzman: "Ektotermdir: v\xFCcut \u0131s\u0131s\u0131n\u0131 \xE7evreden al\u0131r. Metabolizmas\u0131 \xE7ok yava\u015F oldu\u011Fu i\xE7in d\xFC\u015F\xFCk oksijene memelilerden \xE7ok daha dayan\u0131kl\u0131d\u0131r. Tohum yayarak orman\u0131 besler.",
          etk: ["Tohum yay\u0131l\u0131m\u0131"]
        },
        yilan: {
          tak: "S\xFCr\xFCngenler \u203A Pullular \u203A Ku\u015Fy\u0131lan\u0131giller (Colubridae)",
          yer: "Kemirgen, kertenkele, yumurta",
          yenir: "Yok",
          uzman: "Ayda birka\xE7 kez beslenmesi yeter. Kubbede kemirgen olmad\u0131\u011F\u0131 i\xE7in besin k\u0131tl\u0131\u011F\u0131 ya\u015Famas\u0131 beklenir (\xC7); kubbedeki t\xFCr bilinmiyor (T).",
          etk: ["K\xFC\xE7\xFCk omurgal\u0131 av\u0131"]
        },
        kertenkele: {
          tak: "S\xFCr\xFCngenler \u203A Pullular \u203A Anolisgiller (Dactyloidae)",
          yer: "K\xFC\xE7\xFCk b\xF6cekler",
          yenir: "Y\u0131lan",
          uzman: "Gerdan derisini a\xE7arak ileti\u015Fim kurar; \u0131\u015F\u0131\u011Fa ve s\u0131cakl\u0131\u011Fa g\xF6re renk de\u011Fi\u015Ftirir. B\xF6cek t\xFCketimiyle kar\u0131nca ve \xE7ekirgeye bask\u0131 yapar.",
          etk: ["B\xF6cek av\u0131"]
        },
        mercan: {
          tak: "Knidliler \u203A Mercanlar \u203A Ta\u015F mercanlar (Scleractinia)",
          yer: "Ortak ya\u015Fayan alglerin (zooksantel) fotosentez \xFCr\xFCn\xFC; gece plankton",
          yenir: "Papa\u011Fan bal\u0131\u011F\u0131 (do\u011Fada)",
          uzman: 'Dokusundaki zooksantel algleri ona \u015Feker verir, mercan da onlara bar\u0131nak ve azot. S\u0131cakl\u0131k ve asitlik art\u0131nca algleri atar (a\u011Farma). \u0130skelet kalsiyum karbonatt\u0131r: pH d\xFC\u015Ft\xFCk\xE7e yapmak zorla\u015F\u0131r. Kubbede beyin mercan\u0131nda "beyaz bant" hastal\u0131\u011F\u0131 g\xF6r\xFCld\xFC (B); yine de mercanlar \xFCredi (B).',
          etk: ["Resif yap\u0131s\u0131", "Bal\u0131k bar\u0131na\u011F\u0131"]
        },
        istakoz: {
          tak: "Kabuklular \u203A On ayakl\u0131lar \u203A Dikenli istakozgiller",
          yer: "Salyangoz, midye, deniz kestanesi, d\xF6k\xFCnt\xFC",
          yenir: "Ekip (kilit y\u0131rt\u0131c\u0131 rol\xFC)",
          uzman: "K\u0131skac\u0131 yoktur; antenlerini s\xFCrterek ses \xE7\u0131kar\u0131r. Gececil bir avc\u0131d\u0131r; kubbede resifin k\xFC\xE7\xFCk omurgas\u0131zlar\u0131na fazla bask\u0131 yapt\u0131\u011F\u0131 i\xE7in ekip avlad\u0131 (B).",
          etk: ["Omurgas\u0131z av\u0131"]
        },
        tetik: {
          tak: "I\u015F\u0131nsal y\xFCzge\xE7liler \u203A Tetik bal\u0131kgiller (Balistidae)",
          yer: "Deniz kestanesi, yenge\xE7, yumu\u015Fak\xE7a",
          yenir: "Ekip",
          uzman: 'S\u0131rt y\xFCzgecindeki ilk dikeni ikincisiyle kilitleyip yar\u0131\u011Fa s\u0131k\u0131\u015F\u0131r ("tetik"). G\xFC\xE7l\xFC \xE7eneleriyle mercan \xFCst\xFCndeki omurgas\u0131zlar\u0131 par\xE7alar; kubbede resife zarar verdi\u011Fi i\xE7in ekip avlad\u0131 (B).',
          etk: ["Omurgas\u0131z av\u0131"]
        },
        phyto: {
          tak: "\xD6r\xFCmce\u011Fimsiler \u203A Akarlar \u203A Phytoseiidae",
          yer: "K\u0131rm\u0131z\u0131 \xF6r\xFCmcek (uzman avc\u0131)",
          yenir: "Yok",
          uzman: "K\u0131rm\u0131z\u0131 \xF6r\xFCmce\u011Fin uzman avc\u0131s\u0131d\u0131r; av\u0131 bitince a\xE7l\u0131ktan \xF6l\xFCr. D\xFC\u015F\xFCk nemde yumurta a\xE7\u0131l\u0131m\u0131 sert d\xFC\u015Fer: %60\u201365 civar\u0131nda belirgin kay\u0131p, ~%50 nemde \xE7ok d\xFC\u015F\xFCk (L); kubbenin %45 alt\u0131ndaki nemi bu y\xFCzden aleyhineydi (\xC7).",
          etk: ["K\u0131rm\u0131z\u0131 \xF6r\xFCmcek kontrol\xFC"]
        },
        cucu: {
          tak: "\xD6r\xFCmce\u011Fimsiler \u203A Akarlar \u203A Phytoseiidae",
          yer: "Trips, akarlar, polen",
          yenir: "Yok",
          uzman: "Genelci avc\u0131d\u0131r; av azal\u0131nca polenle ya\u015Fayabilir. Kubbede sal\u0131nan alt\u0131 avc\u0131 akardan biri (Amblyseius cucumeris) (B); en iyi %70\u201380 nemde (L).",
          etk: ["Yass\u0131 akar ve trips kontrol\xFC"]
        }
      }, EK_CANLILAR = {
        cirsir: {
          ad: "C\u0131rc\u0131r b\xF6ce\u011Fi",
          lat: "Gryllidae",
          grup: "b\xF6cek",
          biyom: "Savan, orman",
          tak: "B\xF6cekler \u203A D\xFCz kanatl\u0131lar \u203A C\u0131rc\u0131rgiller",
          yer: "Bitki, d\xF6k\xFCnt\xFC, k\xFC\xE7\xFCk b\xF6cekler",
          gercek: "\xC7\u0131lg\u0131n kar\u0131nca c\u0131rc\u0131r b\xF6ceklerini yok etti (B). Gece sesleri aras\u0131nda an\u0131l\u0131yor (B).",
          uzman: "Erkekler kanatlar\u0131ndaki tara\u011F\u0131 s\xFCrterek \xF6ter; \xF6tme h\u0131z\u0131 s\u0131cakl\u0131kla artar (Dolbear yasas\u0131)."
        },
        kurbaga: {
          ad: "Kurba\u011Fa",
          lat: "Anura (temsil\xEE)",
          grup: "amfibi",
          biyom: "Batakl\u0131k, orman",
          temsili: !0,
          tak: "Amfibiler \u203A Kurba\u011Falar",
          yer: "B\xF6cekler",
          gercek: "Ekip gece kurba\u011Fa seslerinden s\xF6z ediyor (B); t\xFCr ad\u0131 yok.",
          uzman: "Derisinden de solunum yapar; bu y\xFCzden nem ve su kalitesine \xE7ok duyarl\u0131d\u0131r, ekosistem sa\u011Fl\u0131\u011F\u0131n\u0131n g\xF6stergesidir."
        },
        unlubit: {
          ad: "Unlu bit",
          lat: "Pseudococcidae",
          grup: "b\xF6cek",
          biyom: "Tar\u0131m",
          tak: "B\xF6cekler \u203A Yar\u0131m kanatl\u0131lar \u203A Unlu bitgiller",
          yer: "Bitki \xF6zsuyu",
          gercek: "Tar\u0131m\u0131n zararl\u0131lar\u0131ndan (B); Cryptolaemus u\u011Fur b\xF6ce\u011Fi ile kontrol alt\u0131na al\u0131nd\u0131 (B).",
          uzman: "Mumlu beyaz \xF6rt\xFCs\xFC onu ila\xE7lardan korur; salg\u0131lad\u0131\u011F\u0131 ball\u0131 madde kar\u0131ncalar\u0131 \xE7eker ve k\xFCf mantarlar\u0131n\u0131 besler."
        },
        kriptolemus: {
          ad: "Unlu bit avc\u0131s\u0131 u\u011Fur b\xF6ce\u011Fi",
          lat: "Cryptolaemus montrouzieri",
          grup: "b\xF6cek",
          biyom: "Tar\u0131m",
          tak: "B\xF6cekler \u203A K\u0131n kanatl\u0131lar \u203A U\u011Fur b\xF6ce\u011Figiller",
          yer: "Unlu bit (larva ve ergin)",
          gercek: "\u0130ki y\u0131l tutunan tek ba\u015Far\u0131l\u0131 biyolojik m\xFCcadele ajan\u0131 (B).",
          uzman: 'Avustralya k\xF6kenlidir. Larvas\u0131 mumlu beyaz uzant\u0131lar\u0131yla av\u0131 olan unlu bite benzer; bu "k\u0131l\u0131k" kar\u0131ncalar\u0131n sald\u0131r\u0131s\u0131n\u0131 azalt\u0131r.'
        },
        nematod: {
          ad: "K\xF6k-ur nematodu",
          lat: "Meloidogyne spp.",
          grup: "solucan",
          biyom: "Tar\u0131m",
          tak: "Nematodlar \u203A Meloidogynidae",
          yer: "K\xF6k h\xFCcreleri",
          gercek: "Tar\u0131m\u0131n zararl\u0131lar\u0131ndan (B).",
          uzman: 'K\xF6ke girip "dev h\xFCcreler" olu\u015Fturur; k\xF6kte urlar \xE7\u0131kar, su ve besin al\u0131m\u0131 bozulur.'
        },
        pythium: {
          ad: "Pythium (k\xF6k \xE7\xFCr\xFCkl\xFC\u011F\xFC)",
          lat: "Pythium spp.",
          grup: "oomiset",
          biyom: "Tar\u0131m",
          tak: "Oomisetler (su k\xFCfleri; mantar de\u011Fil)",
          yer: "K\xF6k dokusu",
          gercek: "Bu\u011Fday ve sorgumda k\xF6k \xE7\xFCr\xFCkl\xFC\u011F\xFC yapt\u0131 (B).",
          uzman: "Hareketli sporlar\u0131 suda y\xFCzer; a\u015F\u0131r\u0131 sulanan, oksijensiz topraklarda \xE7o\u011Fal\u0131r. Mantara benzer ama yosunlara daha yak\u0131n bir soydand\u0131r."
        },
        yumusakmercan: {
          ad: "Yumu\u015Fak mercanlar",
          lat: "Alcyonacea",
          grup: "mercan",
          biyom: "Okyanus",
          tak: "Knidliler \u203A Sekiz kollu mercanlar",
          yer: "Zooksantel \xFCr\xFCn\xFC, plankton",
          gercek: "Ekim 1993 say\u0131m\u0131nda 123 yumu\u015Fak mercan kolonisi vard\u0131 (B).",
          uzman: "Kalsiyum karbonat iskelet yerine dokular\u0131nda k\xFC\xE7\xFCk kire\xE7 i\u011Fneleri (skleritler) ta\u015F\u0131r; baz\u0131 t\xFCrlerde doku skleritleri d\xFC\u015F\xFCk pH etkisinden k\u0131smen korur; ama bu tek ba\u015F\u0131na dayan\u0131kl\u0131l\u0131k kan\u0131t\u0131 de\u011Fildir."
        }
      };
      if (!TR) {
        for (let [k, e] of Object.entries(BITKI_UZMAN_EN)) BITKI_UZMAN[k] && Object.assign(BITKI_UZMAN[k], e);
        for (let [k, e] of Object.entries(HAYVAN_UZMAN_EN)) HAYVAN_UZMAN[k] && Object.assign(HAYVAN_UZMAN[k], e);
        for (let [k, e] of Object.entries(EK_CANLILAR_EN)) EK_CANLILAR[k] && Object.assign(EK_CANLILAR[k], e);
      }
    }
  });

  // src/nufus-en.js
  var GRUP_EN, HAYVAN_EN, KAYNAK_EN, kaynakEn, init_nufus_en = __esm({
    "src/nufus-en.js"() {
      GRUP_EN = { hepsi: "all", memeli: "mammal", ku\u015F: "bird", bal\u0131k: "fish", s\u00FCr\u00FCngen: "reptile", b\u00F6cek: "insect", akar: "mite", kabuklu: "crustacean", mercan: "coral" }, HAYVAN_EN = {
        keci: {
          ad: "African pygmy goat",
          biyom: "Farm, animal pens",
          rol: "Milk (most of the crew's animal calories), manure, weed clearing",
          gercek: `The dome's "most successful animals". They started with 4 does + 1 buck; they gave 1.14 kg of milk a day on average; 6 kids were raised for meat. Each goat needed ~4 kg of feed and 4 kg of roughage a day.`,
          omur: "10\u201315 (max. 20)",
          vals: [["Body mass", "18\u201332 kg"], ["Lifespan", "10\u201315 years (longest recorded ~20)"], ["Sexual maturity", "8\u201312 months (first mating ~9 months)"], ["Gestation", "145\u2013153 days"], ["Offspring", "1\u20134, usually twins; mean 1.8"], ["Birth interval", "1 per year (can come into heat year-round)"], ["Milk", "1\u20132 kg/day (dome mean 1.14)"], ["Resting O\u2082", "basal 5.3\u20138.2 L/h (Kleiber, 18\u201332 kg); daily mean ~1.7\xD7"], ["Heat stress", "> 30 \xB0C, earlier if humid"]],
          belirsiz: [`The breed is contradictory in the sources: the dome's agriculture report says "African pygmy goat", a popular source says "Nigerian dwarf goat". They are related breeds of the same species; Nigerian dwarfs have larger litters (3\u20134).`]
        },
        tavuk: {
          ad: "Jungle fowl \xD7 silkie hybrid",
          biyom: "Farm, coop",
          rol: "Eggs, a little meat; fed on azolla, vegetable scraps and caught insects",
          gercek: "35 hens + 3 roosters. Egg output was far lower than expected; over two years ~14 kg of eggs and 8 kg of chicken meat in total.",
          omur: "6\u201310 (5\u20138 on farms)",
          vals: [["Body mass", "0.8\u20131.4 kg (bantam hybrid)"], ["Lifespan", "6\u201310 years"], ["Start of laying", "5\u20136 months"], ["Incubation", "21 days"], ["Eggs", "jungle fowl ~20/yr, silkie ~100/yr; hybrid ~60\u2013100/yr"], ["Resting O\u2082", "~0.7 L/h (1 kg)"], ["Heat stress", "> 28 \xB0C laying drops, > 38 \xB0C risk of death"]],
          belirsiz: ["The hybrid's annual egg count was never measured; the midpoint of the parents was used (25% per day)."]
        },
        domuz: {
          ad: "Ossabaw pig",
          biyom: "Farm, animal pens",
          rol: "Meat; recycles waste by eating scraps",
          gercek: "2 sows + 1 boar; they produced 7 piglets. They couldn't keep weight on and the sow never conceived again; they were removed from the system at the end of the first year. 59 kg of pork in total.",
          omur: "10\u201315",
          vals: [["Body mass", "sow 68\u2013113 kg, boar 113\u2013159 kg (kept young and lean in the dome, ~80 kg assumed)"], ["Lifespan", "10\u201315 years"], ["Maturity", "6\u20138 months"], ["Gestation", '114 days ("3 months, 3 weeks, 3 days")'], ["Litter", "4\u20138 (7 from 2 sows in the dome)"], ["Litters per year", "1.5\u20132"], ["Resting O\u2082", "basal ~16 L/h (80 kg); 14\u201327 L/h over 68\u2013159 kg"], ["Heat stress", "almost no sweat glands: > 27 \xB0C performance drops, > 32 \xB0C dangerous"]],
          belirsiz: [`No metabolism measurements exist for the Ossabaw breed; the general Kleiber mammal curve was used. The breed's "thrifty gene" may mean a lower basal metabolism.`]
        },
        tilapya: {
          ad: "Nile tilapia",
          biyom: "Rice paddy and azolla ponds",
          rol: "Protein (target ~1 portion per person per week); feeds on azolla and algae",
          gercek: "Raised in the rice and azolla ponds; only ~10 kg of fish were harvested over two years.",
          vals: [["Body mass", "0.25\u20130.5 kg at harvest, max. ~4 kg"], ["Lifespan", "4\u201310 years"], ["Maturity", "4\u20136 months (28 \xB0C)"], ["Brooding", "10\u201314 days in the female's mouth"], ["Eggs", "200\u20131,500 per spawning, every 4\u20136 weeks"], ["O\u2082 (measured, 200 g fish)", "20 \xB0C 8.2 \xB7 25 \xB0C 13.0 \xB7 30 \xB0C 16.0 \xB7 34.9 \xB0C 24.0 mL/h (Suisanzoshoku 37:225 study, found by ChatGPT)"], ["Critical O\u2082 saturation", "20 \xB0C 11% \xB7 25 \xB0C 18% \xB7 30 \xB0C 26% \xB7 35 \xB0C 32%"], ["Optimal temperature", "28\u201332 \xB0C; < 12 \xB0C and > 42 \xB0C lethal"], ["Hypoxia", "very tolerant: down to 1\u20132 mg/L"]],
          belirsiz: ["The starting number in the dome is not in the sources (game assumption: 120 adults, 200 juveniles)."]
        },
        galago: {
          ad: "Galago (bushbaby)",
          biyom: "Rainforest",
          rol: "Companionship and morale; eats insects and tree gum",
          gercek: "Not a farm animal; added for the crew's morale. The galagos bred inside.",
          omur: "3\u20134 in the wild, 10\u201316 in captivity",
          temsili: 'The sources only say "galago"; the most common captive species was chosen as representative.',
          vals: [["Body mass", "150\u2013300 g"], ["Lifespan", "14\u201316 years (captive)"], ["Maturity", "female ~240, male ~300 days"], ["Gestation", "110\u2013124 days"], ["Offspring", "1\u20132 (twins common)"], ["Births per year", "2"], ["Resting O\u2082", "~137 mL/h (measured basal power 0.76 W); ~75% of the Kleiber expectation"]],
          belirsiz: ["The species is not named in the sources.", "Starting number unknown (game: 2 females, 1 male)."]
        },
        sinekkusu: {
          ad: "Hummingbird",
          biyom: "Rainforest, savanna",
          rol: "Pollination (fertilises flowers with its bill)",
          gercek: "Chosen because it is hardy and its courtship doesn't involve flying into glass. It did not survive: all the pollinators disappeared and crops were pollinated by hand.",
          omur: "3\u20135 (max. 9)",
          temsili: "The sources give no species name; the species with the best-known physiology was chosen as representative.",
          vals: [["Body mass", "3\u20134 g"], ["Lifespan", "3\u20135 years"], ["Maturity", "1 year"], ["Incubation + nestling", "14\u201316 + 18\u201322 days"], ["Eggs", "2"], ["Broods per year", "1\u20132"], ["O\u2082", "resting ~14 mL/h (measured basal power 0.078 W), ~140 while hovering, ~1\u20132 in nightly torpor"], ["Energy", "its own body weight in nectar every day; starves quickly when flowers are scarce"]],
          belirsiz: ["Species name unknown.", "Starting number unknown (game: 3 pairs).", "Gemini gave 35\u201355 mL/h for resting O\u2082; the measurement ChatGPT found (0.078 W) and the Lasiewski equation give ~12\u201314 mL/h, so 14 was used."]
        },
        ari: {
          ad: "Honey bee",
          biyom: "Farm, savanna",
          rol: "Pollination, honey",
          gercek: "Like all the pollinators, the bees disappeared. Possible causes: too few flowers and too little pollen, the glass blocking ultraviolet light (bees use UV and polarised light to navigate), humidity. The sources give no definite cause.",
          omur: "worker 5\u20136 weeks (summer) / 4\u20136 months (winter); queen 2\u20135 years",
          vals: [["Worker mass", "~0.1 g"], ["Development", "worker 21 days (egg 3, larva 6, pupa 12); queen 16 days"], ["Queen's eggs", "up to 1,500\u20132,000/day"], ["Colony", "10,000\u201360,000 workers"], ["O\u2082", "resting worker ~0.03 mL/h; when very active 4.9 mL/h at 25 \xB0C, 1.8 at 40 \xB0C (measured: it FALLS in the heat, because they stop spending energy warming their muscles)"], ["Hypoxia", "flight metabolism is maintained down to 10 kPa (~10% O\u2082); no bee deaths expected at 14%"], ["Hive", "kept constant at 34\u201335 \xB0C; individuals don't behave like ectotherms"]],
          belirsiz: ["Resting O\u2082 in the sources ranges 0.03\u20130.3 mL/h and depends heavily on measurement conditions.", "Number of colonies in the dome unknown (game: 2).", "Cause of death is debated; in the model it is tied to the flower-abundance slider."]
        },
        karinca: {
          ad: "Crazy ant",
          biyom: "Everywhere (stowaway)",
          rol: "Unwanted invader: wiped out the other ants, katydids and crickets",
          gercek: "It got in from outside as a stowaway and became one of the winners. Its many-queened colonies spread quickly.",
          omur: "worker 2\u20133 months, queen > 1 year",
          vals: [["Worker mass", "0.3\u20130.5 mg"], ["Development", "egg to worker ~40\u201360 days (25\u201328 \xB0C)"], ["Queens", "many queens; colonies multiply by budding"], ["O\u2082", "~0.2 \xB5L/h per worker (20 \xB0C)"], ["Heat", "loves warmth; fastest at 30\u201335 \xB0C"]],
          belirsiz: ["Daily eggs per queen are poorly measured.", "The timing and size of the stowaway arrival are unknown (game: day 60, 1,000 individuals).", "Individual O\u2082 is estimated from an insect scaling equation."]
        },
        hamam: {
          ad: "Australian cockroach",
          biyom: "Farm, habitat",
          rol: "Decomposer; caught as chicken feed. Also a pest",
          gercek: "One of the winners: its population exploded. The crew caught them in traps and fed them to the chickens.",
          omur: "1\u20131.5 years (adult 4\u20136 months)",
          vals: [["Mass", "0.8\u20131.2 g"], ["Ootheca", "~24 eggs, 20\u201330 oothecae per female lifetime"], ["Egg development", "~40 days"], ["Nymph stage", "6\u201312 months"], ["O\u2082", "~0.2 mL/h (20 \xB0C)"], ["Hypoxia", "insects tolerate down to 5%"]],
          belirsiz: ["Starting number is a game assumption."]
        },
        katydid: {
          ad: "Katydid (bush cricket)",
          biyom: "Rainforest, savanna",
          rol: "Leaf eater; food for birds and reptiles",
          gercek: "It multiplied at first, then declined under pressure from the crazy ant.",
          omur: "3\u201312 months",
          temsili: 'The sources only say "katydid"; family-level values were used.',
          vals: [["Mass", "1\u20135 g"], ["Eggs", "50\u2013300 per female"], ["Development", "egg 1\u20136 months (diapause), nymph ~2 months"], ["O\u2082", "~0.5 mL/h (20 \xB0C)"]],
          belirsiz: ["Species unknown; family value.", "Starting number is a game assumption."]
        },
        broad: {
          ad: "Broad mite",
          biyom: "Farm",
          rol: "The worst pest: potato, sweet potato, beans, pepper, eggplant",
          gercek: "It forced the crew to switch from white potato to sweet potato and lablab bean. Predatory mites were released but failed to establish.",
          omur: "10\u201315 days",
          vals: [["Size", "~0.2 mm, ~1\u20133 \xB5g"], ["Development", "egg to adult 7.4 days at 18 \xB0C, 3.5 days at 32 \xB0C"], ["Eggs per female", "18 \xB0C 16.5 \xB7 25 \xB0C 44.3 \xB7 32 \xB0C 13.3 (heat speeds development but reduces eggs)"], ["Female ratio", "~80%"], ["Generations", "15\u201330 per year"], ["Temperature", "25\u201330 \xB0C and high humidity are most favourable"]],
          belirsiz: ["Individual O\u2082 never measured; estimated from an insect\u2013mite scaling equation (~1 mL\xB7g\u207B\xB9\xB7h\u207B\xB9): ~0.002 \xB5L/h."]
        },
        tetra: {
          ad: "Two-spotted spider mite",
          biyom: "Farm",
          rol: "Pest: sucks leaf cells, spins webs",
          gercek: "The second important mite pest seen in the dome.",
          omur: "2\u20134 weeks",
          vals: [["Mass", "10\u201325 \xB5g"], ["Development", "7\u201310 days (25 \xB0C), 6 days in heat"], ["Eggs", "80\u2013120 per female"], ["Generations", "15\u201325 per year"], ["Temperature", "fecundity rises up to 30 \xB0C and falls at 35 \xB0C; dry air speeds outbreaks"]],
          belirsiz: ["Individual O\u2082 is an estimate."]
        },
        ugur: {
          ad: "Ladybird",
          biyom: "Farm",
          rol: "Biological control: predator of mites and aphids",
          gercek: "Released against the pests (Bilim ve Teknik 1992). Whether it established is not clear from the sources.",
          omur: "1\u20133 months (adult), overwintering ones ~1 year",
          temsili: "The species used in the dome is not stated; the best-selling biocontrol species was chosen as representative.",
          vals: [["Mass", "~20 mg"], ["Development", "egg 3\u20135, larva 14\u201320, pupa ~7 days"], ["Eggs", "200\u20131,000 per female (if prey is plentiful)"], ["Prey", "larvae and adults eat dozens of mites/aphids a day"], ["O\u2082", "~0.012 mL/h (20 \xB0C)"]],
          belirsiz: ["Species and number released in the dome unknown.", "Predation coefficients (a, h) roughly scaled from laboratory values."]
        },
        tespih: {
          ad: "Pill bug",
          biyom: "Soil, farm",
          rol: "Decomposer; caught as chicken feed",
          gercek: "The chickens were fed with pill bugs caught in traps.",
          omur: "2\u20133 years (max. 5)",
          vals: [["Mass", "50\u2013150 mg"], ["Brooding", "3\u20134 weeks in the female's brood pouch"], ["Offspring", "20\u2013100 per brood, 1\u20132 broods a year"], ["Maturity", "~1 year"], ["O\u2082", "~0.01 mL/h (20 \xB0C)"], ["Heat", "breeding stops > 32 \xB0C"]],
          belirsiz: ["Starting number is a game assumption."]
        },
        sivri: {
          ad: "Mosquito",
          biyom: "Mangrove marsh",
          rol: "Part of the marsh food chain (larvae feed fish and insects)",
          gercek: 'When the Florida mangrove model was built, "even the mosquitoes" were brought in deliberately (Discovery 1991).',
          omur: "female 2\u20134 weeks",
          temsili: "Mosquitoes are known to have been put into the marsh model deliberately; the species is unknown.",
          vals: [["Mass", "2\u20135 mg"], ["Development", "egg 1\u20132, larva 5\u20138, pupa 2 days (27 \xB0C)"], ["Eggs", "100\u2013300 per raft, after a blood meal"], ["O\u2082", "~0.004 mL/h"]],
          belirsiz: ["Species and number unknown."]
        },
        kaplumbaga: {
          ad: "Red-footed tortoise",
          biyom: "Savanna, forest edge",
          rol: "Eats fallen fruit and leaves, disperses seeds",
          gercek: "One of the dome's ~40 land vertebrate species. 19 of 25 vertebrate species went extinct.",
          temsili: 'The sources only say "tortoise"; chosen as representative because it is a savanna and forest-edge species.',
          vals: [["Mass", "4\u20139 kg"], ["Lifespan", "more than 50 years"], ["Maturity", "5\u20138 years"], ["Incubation", "105\u2013200 days"], ["Eggs", "2\u201315 (mean 5), several times a year"], ["O\u2082", "~90 mL/h (5 kg, 20 \xB0C)"], ["Hypoxia", "reptiles are the vertebrates most tolerant of low O\u2082"]],
          belirsiz: ["Species and number unknown.", "It doesn't reach maturity within 2 years, so it doesn't breed in the model."]
        },
        yilan: {
          ad: "Snake",
          biyom: "Savanna, rainforest",
          rol: "Hunts rodents and lizards",
          gercek: "One of the land vertebrates; the sources don't record its fate individually.",
          omur: "15\u201320 (max. 32)",
          temsili: "The sources give no species name; the small snake with the best-known physiology was chosen as representative.",
          vals: [["Mass", "~0.9 kg"], ["Lifespan", "15\u201320 years (longest recorded 32)"], ["Maturity", "16\u201318 months"], ["Incubation", "35\u201368 days"], ["Eggs", "10\u201315, max. 30; 1\u20132 times a year"], ["O\u2082", "~22 mL/h (20 \xB0C, fasting; not measured, from a reptile scaling equation); rises 5\u201310\xD7 after a meal"]],
          belirsiz: ["Species and number unknown."]
        },
        kertenkele: {
          ad: "Green anole",
          biyom: "Rainforest",
          rol: "Insect hunter",
          gercek: "One of the land vertebrates.",
          omur: "4\u20137 (1\u20132 in the wild)",
          temsili: `The sources don't say "lizard", they say "~40 land species"; a small lizard suited to a rainforest was chosen as representative.`,
          vals: [["Mass", "3\u20136 g"], ["Lifespan", "4\u20137 years"], ["Maturity", "8\u20139 months"], ["Incubation", "35\u201349 days"], ["Eggs", "1\u20132 per clutch, 6\u20139 a year in total"], ["O\u2082", "~0.6 mL/h (20 \xB0C)"]],
          belirsiz: ["Species and number unknown."]
        },
        mercan: {
          ad: "Brain coral",
          biyom: "Ocean",
          rol: "Reef builder; its symbiotic algae produce oxygen by day",
          gercek: 'Coral losses were smaller than expected and the corals reproduced. The corals had a tissue-loss disease the sources call "white band". (Note: in the Caribbean white band disease mainly affects branching Acropora corals; the similar condition in brain coral is classed as white plague or SCTLD.) pH was stabilised with a chemical buffer.',
          omur: "centuries (colony)",
          temsili: 'The source says "brain coral"; a common Caribbean species was chosen as representative.',
          vals: [["Growth", "~0.3\u20130.4 cm of radius per year"], ["Reproduction", "one mass spawning a year (late summer, after the full moon)"], ["Dark respiration", "~0.02 mL O\u2082 / cm\xB2 / h"], ["Photosynthesis", "daytime gross production is 2\u20133\xD7 respiration"], ["Bleaching", "bleaching if temperatures 1 \xB0C above the warmest-month mean last 4 weeks (4 \xB0C-weeks); death at 8 \xB0C-weeks"]],
          belirsiz: ["The coral area in the dome is unknown (game: 20 m\xB2).", `The sources' "white band" label is disputed for brain coral; in the model "tissue-loss disease" (white plague / SCTLD type) is a separate event card.`]
        },
        istakoz: {
          ad: "Spiny lobster",
          biyom: "Ocean",
          rol: 'Reef predator; the crew harvested it in the role of "keystone predator"',
          gercek: "The crew kept the ocean in balance by harvesting lobsters and triggerfish.",
          vals: [["Mass", "0.5\u20131.5 kg"], ["Lifespan", "15\u201320 years"], ["Maturity", "2\u20133 years"], ["Eggs", "0.5\u20132 million per brood, carried 3\u20134 weeks under the abdomen"], ["Larvae", "6\u201312 months in the open sea (phyllosoma)"], ["O\u2082 (measured)", "49.4 mg O\u2082/kg/h \u2192 18 mL/h for a 520 g animal, ~30 mL/h for 1 kg (20 \xB0C)"]],
          belirsiz: ["Number unknown (game: 6)."]
        },
        tetik: {
          ad: "Triggerfish",
          biyom: "Ocean",
          rol: "Hunts sea urchins and crustaceans; a reef predator",
          gercek: "The crew controlled its numbers by fishing.",
          temsili: "The source gives no species name; a typical Caribbean reef triggerfish was chosen as representative.",
          vals: [["Mass", "0.5\u20132 kg"], ["Lifespan", "10\u201315 years"], ["Maturity", "1\u20132 years"], ["Eggs", "nest on the bottom, hatch in ~1 day; larvae in the open sea"], ["O\u2082", "~55 mL/h (1 kg, 20 \xB0C)"], ["Hypoxia", "reef fish: < 4 mg/L combined with > 30 \xB0C is lethal"]],
          belirsiz: ["Species and number unknown.", "No species-specific O\u2082 measurement found; reef-fish average."]
        },
        phyto: {
          ad: "Predatory mite (Phytoseiulus persimilis)",
          biyom: "Farm",
          rol: "Biological control: eats only spider mites (Tetranychus); starves when the prey runs out",
          omur: "~3\u20134 weeks",
          belirsiz: ["Humidity threshold is approximate (E): ~12% hatching at 45% humidity. An adult eats ~20 spider mites (eggs/young) a day: h = 0.05 days. Development ~5 days at 25 \xB0C, ~3 eggs a day.", "Predation coefficient a was scaled (E)."]
        },
        cucu: {
          ad: "Predatory mite (Neoseiulus cucumeris)",
          biyom: "Farm",
          rol: "Biological control: eats broad mites and thrips; can also live on pollen for a while",
          omur: "~4 weeks",
          belirsiz: ["Humidity threshold is approximate (E): ~50% hatching at 45% humidity. ~8 broad mites a day: h = 0.12 days; development ~8 days at 25 \xB0C; ~2 eggs a day (E)."]
        }
      }, KAYNAK_EN = [
        ["AnAge veritaban\u0131", "AnAge database"],
        ["[kubbe verisi]", "[dome data]"],
        ["[kubbe zararl\u0131lar\u0131]", "[dome pests]"],
        ["(melez)", "(hybrid)"],
        ["(Ossabaw \u0131rk\u0131)", "(Ossabaw breed)"],
        ["prosimiyen metabolizmas\u0131", "prosimian metabolism"],
        ["kar\u0131nca solunum \xF6l\xE7\xFCmleri", "ant respiration measurements"],
        [" ve ark.", " et al."],
        ["solunum \xF6l\xE7\xFCmleri", "respiration measurements"],
        ["\xFCz\xFCmde s\u0131cakl\u0131k\u2013ya\u015Fam tablosu", "temperature\u2013life table on grapes"],
        ["Bilim ve Teknik, \u015Eubat", "Bilim ve Teknik (Turkish science magazine), February"],
        ["Karayip dikenli istakozu solunum \xE7al\u0131\u015Fmas\u0131", "Caribbean spiny lobster respiration study"],
        ["resif bal\u0131\u011F\u0131 hipoksisi", "reef fish hypoxia"]
      ], kaynakEn = (s) => KAYNAK_EN.reduce((a, [tr, en]) => a.split(tr).join(en), s);
    }
  });

  // src/nufus.js
  var SP, HAYVAN_TURLERI, init_nufus = __esm({
    "src/nufus.js"() {
      init_dil();
      init_nufus_en();
      SP = [
        {
          id: "keci",
          ad: "Afrika pigme ke\xE7isi",
          lat: "Capra hircus (African Pygmy)",
          grup: "memeli",
          renk: "#c77d4a",
          ic: "\u{1F410}",
          biyom: "Tar\u0131m, hayvan b\xF6lmesi",
          rol: "S\xFCt (ekibin hayvansal kalorisinin \xE7o\u011Fu), g\xFCbre, ot temizli\u011Fi",
          gercek: 'Kubbenin "en ba\u015Far\u0131l\u0131 hayvanlar\u0131". 4 di\u015Fi + 1 teke ile ba\u015Flad\u0131; g\xFCnde ortalama 1,14 kg s\xFCt verdi; et i\xE7in 6 o\u011Flak b\xFCy\xFCt\xFCld\xFC. Ke\xE7i ba\u015F\u0131na g\xFCnde ~4 kg yem ve 4 kg kaba yem gerekti.',
          M: 25,
          omur: "10\u201315 (en \xE7ok 20)",
          ergen: 270,
          gebe: 150,
          yavru: [1, 1.8, 4],
          dogumYil: 1,
          sutKg: 1.14,
          met: { tip: "memeli", k: 1, akt: 1.7 },
          isi: { UCT: 30, olum: 40 },
          o2: { P50: 10, n: 4, Pk: 11 },
          siler: [0.6, 8, 0.04, 3e-3, 0.35],
          model: "ibm",
          N0: { d: 4, e: 1 },
          kap: 11,
          vals: [["V\xFCcut k\xFCtlesi", "18\u201332 kg"], ["\xD6m\xFCr", "10\u201315 y\u0131l (kay\u0131tl\u0131 en uzun ~20)"], ["Cinsel olgunluk", "8\u201312 ay (ilk \xE7iftle\u015Fme ~9 ay)"], ["Gebelik", "145\u2013153 g\xFCn"], ["Yavru", "1\u20134, \xE7o\u011Funlukla ikiz; ortalama 1,8"], ["Do\u011Fum aral\u0131\u011F\u0131", "y\u0131lda 1 (y\u0131l boyu k\u0131zg\u0131nl\u0131k g\xF6sterebilir)"], ["S\xFCt", "1\u20132 kg/g\xFCn (kubbede ort. 1,14)"], ["Dinlenme O\u2082", "bazal 5,3\u20138,2 L/saat (Kleiber, 18\u201332 kg); g\xFCnl\xFCk ortalama ~1,7 kat\u0131"], ["Is\u0131 stresi", "> 30 \xB0C, nem y\xFCksekse daha erken"]],
          belirsiz: ['Irk kaynaklarda \xE7eli\u015Fkili: kubbenin tar\u0131m raporu "Afrika pigme ke\xE7isi", bir pop\xFCler kaynak "Nijerya c\xFCce ke\xE7isi" diyor. \u0130kisi ayn\u0131 t\xFCr\xFCn akraba \u0131rklar\u0131; Nijerya c\xFCcesinde yavru say\u0131s\u0131 daha y\xFCksek (3\u20134).'],
          kaynak: ["Kleiber, M. (1961) The Fire of Life", "NRC (2007) Nutrient Requirements of Small Ruminants", "AnAge veritaban\u0131 (Capra hircus)", "Silverstone & Nelson (1996) Life Support & Biosphere Science 3:81\u201386 [kubbe verisi]"]
        },
        {
          id: "tavuk",
          ad: "Orman tavu\u011Fu \xD7 ipek tavu\u011Fu melezi",
          lat: "Gallus gallus (melez)",
          grup: "ku\u015F",
          renk: "#b9822f",
          ic: "\u{1F414}",
          biyom: "Tar\u0131m, k\xFCmes",
          rol: "Yumurta, biraz et; azolla, sebze kabu\u011Fu ve yakalanan b\xF6ceklerle beslendi",
          gercek: "35 tavuk + 3 horoz. Yumurta beklenenden \xE7ok az oldu; iki y\u0131lda toplam ~14 kg yumurta, 8 kg tavuk eti.",
          M: 1,
          omur: "6\u201310 (\xE7iftlikte 5\u20138)",
          ergen: 150,
          gebe: 21,
          yumurtaGun: 0.25,
          yavru: [1, 1, 1],
          met: { tip: "kus", akt: 1.6 },
          isi: { UCT: 28, olum: 41 },
          o2: { P50: 8, n: 4, Pk: 10 },
          siler: [1, 12, 0.08, 0.01, 0.4],
          model: "ibm",
          N0: { d: 35, e: 3 },
          kap: 45,
          vals: [["V\xFCcut k\xFCtlesi", "0,8\u20131,4 kg (bantam melezi)"], ["\xD6m\xFCr", "6\u201310 y\u0131l"], ["Yumurtlamaya ba\u015Flama", "5\u20136 ay"], ["Kulu\xE7ka", "21 g\xFCn"], ["Yumurta", "orman tavu\u011Fu ~20/y\u0131l, ipek tavu\u011Fu ~100/y\u0131l; melez ~60\u2013100/y\u0131l"], ["Dinlenme O\u2082", "~0,7 L/saat (1 kg)"], ["Is\u0131 stresi", "> 28 \xB0C yumurta d\xFC\u015Fer, > 38 \xB0C \xF6l\xFCm riski"]],
          belirsiz: ["Melezin y\u0131ll\u0131k yumurta say\u0131s\u0131 \xF6l\xE7\xFClmemi\u015F; ebeveynlerin ortas\u0131 al\u0131nd\u0131 (%25 g\xFCn ba\u015F\u0131na)."],
          kaynak: ["Lasiewski & Dawson (1967) Condor 69:13\u201323", "AnAge (Gallus gallus)", "Silverstone & Nelson (1996) [kubbe verisi]"]
        },
        {
          id: "domuz",
          ad: "Ossabaw domuzu",
          lat: "Sus scrofa (Ossabaw \u0131rk\u0131)",
          grup: "memeli",
          renk: "#8a5a78",
          ic: "\u{1F416}",
          biyom: "Tar\u0131m, hayvan b\xF6lmesi",
          rol: "Et; art\u0131klar\u0131 yiyerek at\u0131k geri d\xF6n\xFC\u015F\xFCm\xFC",
          gercek: "2 di\u015Fi + 1 erkek, 7 yavru verdiler. Kilo tutturamad\u0131lar, di\u015Fi bir daha gebe kalmad\u0131; ilk y\u0131l\u0131n sonunda sistemden \xE7\u0131kar\u0131ld\u0131lar. Domuz eti toplam 59 kg.",
          M: 80,
          omur: "10\u201315",
          ergen: 200,
          gebe: 114,
          yavru: [2, 4.5, 8],
          dogumYil: 1.6,
          met: { tip: "memeli", k: 1, akt: 1.6 },
          isi: { UCT: 27, olum: 37 },
          o2: { P50: 10, n: 4, Pk: 11 },
          siler: [2, 10, 0.05, 4e-3, 0.3],
          model: "ibm",
          N0: { d: 2, e: 1 },
          cikar: 365,
          vals: [["V\xFCcut k\xFCtlesi", "di\u015Fi 68\u2013113 kg, erkek 113\u2013159 kg (kubbede gen\xE7 ve zay\u0131f tutuldu, ~80 kg al\u0131nd\u0131)"], ["\xD6m\xFCr", "10\u201315 y\u0131l"], ["Ergenlik", "6\u20138 ay"], ["Gebelik", '114 g\xFCn ("3 ay 3 hafta 3 g\xFCn")'], ["Yavru", "4\u20138 (kubbede 2 di\u015Fiden 7)"], ["Y\u0131lda do\u011Fum", "1,5\u20132"], ["Dinlenme O\u2082", "bazal ~16 L/saat (80 kg); 68\u2013159 kg aral\u0131\u011F\u0131nda 14\u201327 L/saat"], ["Is\u0131 stresi", "ter bezi yok denecek kadar az: > 27 \xB0C verim d\xFC\u015Fer, > 32 \xB0C tehlikeli"]],
          belirsiz: ['Ossabaw \u0131rk\u0131na \xF6zg\xFC \xF6l\xE7\xFClm\xFC\u015F metabolizma yok; Kleiber genel memeli e\u011Frisi kullan\u0131ld\u0131. Irk\u0131n "tutumlu gen"i nedeniyle bazal metabolizmas\u0131 daha d\xFC\u015F\xFCk olabilir.'],
          kaynak: ["Brisbin & Mayer (2001) Ossabaw Island hogs", "Kleiber (1961)", "Silverstone & Nelson (1996) [kubbe verisi]"]
        },
        {
          id: "tilapya",
          ad: "Nil tilapyas\u0131",
          lat: "Oreochromis niloticus",
          grup: "bal\u0131k",
          renk: "#2f7f86",
          ic: "\u{1F41F}",
          biyom: "Pirin\xE7 tarlas\u0131 ve azolla havuzlar\u0131",
          rol: "Protein (ki\u015Fi ba\u015F\u0131 haftada ~1 porsiyon hedefi); azolla ve yosunla beslenir",
          gercek: "Pirin\xE7 ve azolla havuzlar\u0131nda yeti\u015Ftirildi; iki y\u0131lda yaln\u0131zca ~10 kg bal\u0131k hasat edildi.",
          M: 0.4,
          omur: "4\u201310",
          ergen: 150,
          gebe: 12,
          st: { tau: 150, fec: 20, dis: 0.5, mJ: 0.02, mA: 1 / 1460, K: 500, hasat: 3e-3 },
          met: { tip: "ekto", v20: 14, su: "tatli", tablo: [[20.2, 0.68], [25, 1.08], [30, 1.33], [34.9, 2]], Mref: 0.2 },
          term: { Tmin: 12, Tmax: 42 },
          o2: { su: !0, P50: 2, n: 3, Pk: 1.5 },
          model: "stage",
          N0: { a: 120, j: 200 },
          vals: [["V\xFCcut k\xFCtlesi", "0,25\u20130,5 kg hasat, en \xE7ok ~4 kg"], ["\xD6m\xFCr", "4\u201310 y\u0131l"], ["Ergenlik", "4\u20136 ay (28 \xB0C)"], ["Kulu\xE7ka", "di\u015Fi a\u011Fz\u0131nda 10\u201314 g\xFCn"], ["Yumurta", "200\u20131.500/yumurtlama, 4\u20136 haftada bir"], ["O\u2082 (\xF6l\xE7\xFCm, 200 g bal\u0131k)", "20 \xB0C 8,2 \xB7 25 \xB0C 13,0 \xB7 30 \xB0C 16,0 \xB7 34,9 \xB0C 24,0 mL/saat (Suisanzoshoku 37:225 \xE7al\u0131\u015Fmas\u0131, ChatGPT'nin buldu\u011Fu)"], ["Kritik O\u2082 doygunlu\u011Fu", "20 \xB0C %11 \xB7 25 \xB0C %18 \xB7 30 \xB0C %26 \xB7 35 \xB0C %32"], ["En uygun s\u0131cakl\u0131k", "28\u201332 \xB0C; < 12 \xB0C ve > 42 \xB0C \xF6l\xFCmc\xFCl"], ["Hipoksi", "\xE7ok dayan\u0131kl\u0131: 1\u20132 mg/L'ye kadar"]],
          belirsiz: ["Kubbedeki ba\u015Flang\u0131\xE7 say\u0131s\u0131 kaynaklarda yok (oyun varsay\u0131m\u0131: 120 yeti\u015Fkin, 200 yavru)."],
          kaynak: ["Effect of water temperature on oxygen consumption in the tilapia Oreochromis niloticus, Suisanzoshoku 37(3):225", "FishBase (Oreochromis niloticus)", "FAO Cultured Aquatic Species: Nile tilapia", "Ross (2000) Tilapias: Biology and Exploitation"]
        },
        {
          id: "galago",
          ad: "Galago (\xE7al\u0131 bebe\u011Fi)",
          lat: "Galago senegalensis",
          temsili: 'Kaynaklar yaln\u0131zca "galago" diyor; en yayg\u0131n tutsak t\xFCr temsil\xEE se\xE7ildi.',
          grup: "memeli",
          renk: "#7e6a9a",
          ic: "\u{1F412}",
          biyom: "Ya\u011Fmur orman\u0131",
          rol: "Arkada\u015Fl\u0131k ve moral; b\xF6cek ve a\u011Fa\xE7 zamk\u0131 yer",
          gercek: "\xC7iftlik hayvan\u0131 de\u011Fildi, ekibin morali i\xE7in kondu. Galagolar i\xE7eride yavrulad\u0131.",
          M: 0.2,
          omur: "do\u011Fada 3\u20134, bak\u0131mda 10\u201316",
          ergen: 240,
          gebe: 118,
          yavru: [1, 1.5, 2],
          dogumYil: 2,
          met: { tip: "memeli", k: 0.75, akt: 1.8 },
          isi: { UCT: 32, olum: 40 },
          o2: { P50: 9, n: 4, Pk: 10 },
          siler: [1.2, 6, 0.06, 3e-3, 0.3],
          model: "ibm",
          N0: { d: 2, e: 1 },
          yabani: !0,
          vals: [["V\xFCcut k\xFCtlesi", "150\u2013300 g"], ["\xD6m\xFCr", "14\u201316 y\u0131l (tutsak)"], ["Ergenlik", "di\u015Fi ~240, erkek ~300 g\xFCn"], ["Gebelik", "110\u2013124 g\xFCn"], ["Yavru", "1\u20132 (ikiz s\u0131k)"], ["Y\u0131lda do\u011Fum", "2"], ["Dinlenme O\u2082", "~137 mL/saat (\xF6l\xE7\xFClen bazal g\xFC\xE7 0,76 W); Kleiber beklentisinin ~%75'i"]],
          belirsiz: ["T\xFCr kaynaklarda adland\u0131r\u0131lmam\u0131\u015F.", "Ba\u015Flang\u0131\xE7 say\u0131s\u0131 bilinmiyor (oyun: 2 di\u015Fi, 1 erkek)."],
          kaynak: ["AnAge (Galago senegalensis)", "Genoud (2002) prosimiyen metabolizmas\u0131", "Silverstone & Nelson (1996)"]
        },
        {
          id: "sinekkusu",
          ad: "Sinekku\u015Fu",
          lat: "Archilochus colubris",
          temsili: "Kaynaklar t\xFCr ad\u0131 vermiyor; fizyolojisi en iyi bilinen t\xFCr temsil\xEE se\xE7ildi.",
          grup: "ku\u015F",
          renk: "#3f9a46",
          ic: "\u{1F426}",
          biyom: "Ya\u011Fmur orman\u0131, savan",
          rol: "Tozla\u015Fma (\xE7i\xE7ekleri gagas\u0131yla d\xF6ller)",
          gercek: "Dayan\u0131kl\u0131 ve cama \xE7arpmayan kur davran\u0131\u015F\u0131 oldu\u011Fu i\xE7in se\xE7ildi. Ya\u015Famad\u0131: t\xFCm tozla\u015Ft\u0131r\u0131c\u0131lar kayboldu, \xFCr\xFCnler elle tozla\u015Ft\u0131r\u0131ld\u0131.",
          M: 35e-4,
          omur: "3\u20135 (en \xE7ok 9)",
          ergen: 365,
          gebe: 38,
          yavru: [1, 2, 2],
          dogumYil: 1.5,
          met: { tip: "kus", akt: 3.5, sabit: 14 },
          isi: { UCT: 35, olum: 42 },
          o2: { P50: 12, n: 5, Pk: 12 },
          siler: [3, 6, 0.3, 0.02, 0.5],
          model: "ibm",
          N0: { d: 3, e: 3 },
          yabani: !0,
          nektar: !0,
          vals: [["V\xFCcut k\xFCtlesi", "3\u20134 g"], ["\xD6m\xFCr", "3\u20135 y\u0131l"], ["Ergenlik", "1 y\u0131l"], ["Kulu\xE7ka + yuva", "14\u201316 + 18\u201322 g\xFCn"], ["Yumurta", "2"], ["Y\u0131lda kulu\xE7ka", "1\u20132"], ["O\u2082", "dinlenme ~14 mL/saat (\xF6l\xE7\xFClen bazal g\xFC\xE7 0,078 W), havada as\u0131l\u0131 kal\u0131rken ~140, gece uyu\u015Fuklu\u011Funda (torpor) ~1\u20132"], ["Enerji", "g\xFCnde v\xFCcut a\u011F\u0131rl\u0131\u011F\u0131 kadar nektar; \xE7i\xE7ek azsa h\u0131zla a\xE7l\u0131k"]],
          belirsiz: ["T\xFCr ad\u0131 bilinmiyor.", "Ba\u015Flang\u0131\xE7 say\u0131s\u0131 bilinmiyor (oyun: 3 \xE7ift).", "Gemini dinlenme O\u2082 i\xE7in 35\u201355 mL/saat verdi; ChatGPT'nin buldu\u011Fu \xF6l\xE7\xFCm (0,078 W) ve Lasiewski denklemi ~12\u201314 mL/saat g\xF6steriyor, 14 kullan\u0131ld\u0131."],
          kaynak: ["Suarez (1992) Experientia 48:565\u2013570", "Lasiewski (1963) Physiol. Zool. 36:122\u2013140", "AnAge (Archilochus colubris)"]
        },
        {
          id: "ari",
          ad: "Bal ar\u0131s\u0131",
          lat: "Apis mellifera",
          grup: "b\xF6cek",
          renk: "#e0b23a",
          ic: "\u{1F41D}",
          biyom: "Tar\u0131m, savan",
          rol: "Tozla\u015Fma, bal",
          gercek: "Tozla\u015Ft\u0131r\u0131c\u0131lar\u0131n hepsi gibi ar\u0131lar da kayboldu. Olas\u0131 nedenler: yetersiz \xE7i\xE7ek ve polen, cam\u0131n ultraviyole \u0131\u015F\u0131\u011F\u0131 kesmesi (ar\u0131lar y\xF6n bulmak i\xE7in UV ve polarize \u0131\u015F\u0131k kullan\u0131r), nem. Kesin neden kaynaklarda yok.",
          M: 1e-4,
          omur: "i\u015F\xE7i 5\u20136 hafta (yaz) / 4\u20136 ay (k\u0131\u015F); krali\xE7e 2\u20135 y\u0131l",
          kol: { yumMax: 1500, gel: 21, iscOmr: 35, K: 4e4, N0: 15e3, koloni: 2, uv: 0.6, yonKayip: 0.015 },
          // yonKayip: UV kesen camda yönünü kaybedip dönmeyen tarlacı payı, günde (Gemini, oyun testi)
          met: { tip: "koloni", v20: 0.03, ucus: 4.9 },
          term: { Tmin: 12, Tmax: 45 },
          o2: { P50: 5, n: 3, Pk: 4 },
          model: "ari",
          vals: [["\u0130\u015F\xE7i k\xFCtlesi", "~0,1 g"], ["Geli\u015Fim", "i\u015F\xE7i 21 g\xFCn (yumurta 3, larva 6, pupa 12); krali\xE7e 16 g\xFCn"], ["Krali\xE7e yumurtas\u0131", "en \xE7ok 1.500\u20132.000/g\xFCn"], ["Koloni", "10.000\u201360.000 i\u015F\xE7i"], ["O\u2082", "dinlenen i\u015F\xE7i ~0,03 mL/saat; yo\u011Fun etkinlikte 25 \xB0C'de 4,9, 40 \xB0C'de 1,8 mL/saat (\xF6l\xE7\xFCm: s\u0131cakta AZALIR, \xE7\xFCnk\xFC kaslar\u0131n\u0131 \u0131s\u0131tmak i\xE7in harcamaz)"], ["Hipoksi", "u\xE7u\u015F metabolizmas\u0131 10 kPa'ya (~%10 O\u2082) kadar korunur; %14'te ar\u0131 \xF6l\xFCm\xFC beklenmez"], ["Kovan", "34\u201335 \xB0C'de sabit tutulur; tek tek ektoterm gibi davranmaz"]],
          belirsiz: ["Dinlenme O\u2082 kaynaklarda 0,03\u20130,3 mL/saat aral\u0131\u011F\u0131nda, \xF6l\xE7\xFCm ko\u015Fullar\u0131na \xE7ok ba\u011Fl\u0131.", "Kubbedeki koloni say\u0131s\u0131 bilinmiyor (oyun: 2).", "\xD6l\xFCm nedeni tart\u0131\u015Fmal\u0131; modelde \xE7i\xE7ek bollu\u011Fu kayd\u0131r\u0131c\u0131s\u0131na ba\u011Fl\u0131."],
          kaynak: ["Winston (1987) The Biology of the Honey Bee", "Harrison & Fewell (2002) Comp. Biochem. Physiol. A", "Allen, Nelson & Alling (2003) Adv. Space Res. 31:1629"]
        },
        {
          id: "karinca",
          ad: "\xC7\u0131lg\u0131n kar\u0131nca",
          lat: "Paratrechina longicornis",
          grup: "b\xF6cek",
          renk: "#5a3a2a",
          ic: "\u{1F41C}",
          biyom: "Her yer (ka\xE7ak giri\u015F)",
          rol: "\u0130stenmeyen istilac\u0131: di\u011Fer kar\u0131ncalar\u0131, \xE7ekirgeleri ve c\u0131rc\u0131r b\xF6ceklerini yok etti",
          gercek: "D\u0131\u015Far\u0131dan ka\xE7ak girdi ve kazananlardan biri oldu. \xC7ok krali\xE7eli kolonileri h\u0131zla yay\u0131ld\u0131.",
          M: 4e-7,
          omur: "i\u015F\xE7i 2\u20133 ay, krali\xE7e > 1 y\u0131l",
          st: { tau: 45, fec: 3, dis: 0.05, mJ: 0.01, mA: 1 / 70, K: 2e6, avci: { av: ["katydid", "ugur"], a: 12e-8, h: 0.5 } },
          met: { tip: "ekto", v20: 2e-4 },
          term: { Tmin: 14, Tmax: 42 },
          o2: { P50: 5, n: 3, Pk: 4 },
          model: "stage",
          N0: { a: 600, j: 400 },
          gelis: 60,
          vals: [["\u0130\u015F\xE7i k\xFCtlesi", "0,3\u20130,5 mg"], ["Geli\u015Fim", "yumurtadan i\u015F\xE7iye ~40\u201360 g\xFCn (25\u201328 \xB0C)"], ["Krali\xE7e", "\xE7ok krali\xE7eli; koloni b\xF6l\xFCnerek \xE7o\u011Fal\u0131r"], ["O\u2082", "i\u015F\xE7i ba\u015F\u0131na ~0,2 \xB5L/saat (20 \xB0C)"], ["Is\u0131", "s\u0131ca\u011F\u0131 sever; 30\u201335 \xB0C en h\u0131zl\u0131"]],
          belirsiz: ["Krali\xE7e ba\u015F\u0131na g\xFCnl\xFCk yumurta say\u0131s\u0131 iyi \xF6l\xE7\xFClmemi\u015F.", "Ka\xE7ak giri\u015Fin zaman\u0131 ve say\u0131s\u0131 bilinmiyor (oyunda 60. g\xFCn, 1.000 birey).", "Bireysel O\u2082 de\u011Feri b\xF6cek \xF6l\xE7ekleme denkleminden tahmin."],
          kaynak: ["Wetterer (2008) Myrmecological News 11:137\u2013149", "Lighton (1989) kar\u0131nca solunum \xF6l\xE7\xFCmleri", "Allen ve ark. (2003)"]
        },
        {
          id: "hamam",
          ad: "Avustralya hamam b\xF6ce\u011Fi",
          lat: "Periplaneta australasiae",
          grup: "b\xF6cek",
          renk: "#7a4a2a",
          ic: "\u{1FAB3}",
          biyom: "Tar\u0131m, ya\u015Fam alan\u0131",
          rol: "Ayr\u0131\u015Ft\u0131r\u0131c\u0131; tavuklara yem olarak yakaland\u0131. Ayn\u0131 zamanda zararl\u0131",
          gercek: "Kazananlardan biri: n\xFCfusu patlad\u0131. Ekip tuzaklarla yakalay\u0131p tavuklara verdi.",
          M: 1e-3,
          omur: "1\u20131,5 y\u0131l (yeti\u015Fkin 4\u20136 ay)",
          st: { tau: 280, fec: 4, dis: 0.5, mJ: 25e-4, mA: 1 / 150, K: 6e4, yenen: "tavuk" },
          met: { tip: "ekto", v20: 0.18 },
          term: { Tmin: 12, Tmax: 40 },
          o2: { P50: 4, n: 3, Pk: 3 },
          model: "stage",
          N0: { a: 40, j: 60 },
          vals: [["K\xFCtle", "0,8\u20131,2 g"], ["Ooteka", "~24 yumurta, di\u015Fi \xF6mr\xFCnde 20\u201330 ooteka"], ["Yumurta geli\u015Fimi", "~40 g\xFCn"], ["Nimf d\xF6nemi", "6\u201312 ay"], ["O\u2082", "~0,2 mL/saat (20 \xB0C)"], ["Hipoksi", "b\xF6cekler %5'e kadar dayan\u0131r"]],
          belirsiz: ["Ba\u015Flang\u0131\xE7 say\u0131s\u0131 oyun varsay\u0131m\u0131."],
          kaynak: ["Bell, Roth & Nalepa (2007) Cockroaches", "Dingha ve ark. (2005) solunum \xF6l\xE7\xFCmleri"]
        },
        {
          id: "katydid",
          ad: "\xC7al\u0131 \xE7ekirgesi (katydid)",
          lat: "Tettigoniidae",
          temsili: 'Kaynaklar yaln\u0131zca "katydid" diyor; familya d\xFCzeyinde de\u011Ferler kullan\u0131ld\u0131.',
          grup: "b\xF6cek",
          renk: "#6e8b4e",
          ic: "\u{1F997}",
          biyom: "Ya\u011Fmur orman\u0131, savan",
          rol: "Yaprak yiyen; ku\u015F ve s\xFCr\xFCngenlere besin",
          gercek: "\xD6nce \xE7o\u011Fald\u0131, sonra \xE7\u0131lg\u0131n kar\u0131ncan\u0131n bask\u0131s\u0131yla geriledi.",
          M: 2e-3,
          omur: "3\u201312 ay",
          st: { tau: 120, fec: 2, dis: 0.5, mJ: 0.025, mA: 1 / 75, K: 8e3 },
          met: { tip: "ekto", v20: 0.5 },
          term: { Tmin: 12, Tmax: 40 },
          o2: { P50: 4, n: 3, Pk: 3 },
          model: "stage",
          N0: { a: 150, j: 300 },
          vals: [["K\xFCtle", "1\u20135 g"], ["Yumurta", "50\u2013300 / di\u015Fi"], ["Geli\u015Fim", "yumurta 1\u20136 ay (diyapoz), nimf ~2 ay"], ["O\u2082", "~0,5 mL/saat (20 \xB0C)"]],
          belirsiz: ["T\xFCr bilinmiyor, familya de\u011Feri.", "Ba\u015Flang\u0131\xE7 say\u0131s\u0131 oyun varsay\u0131m\u0131."],
          kaynak: ["Gwynne (2001) Katydids and Bush-Crickets", "Gillooly ve ark. (2001) Science 293:2248"]
        },
        {
          id: "broad",
          ad: "Yass\u0131 akar (broad mite)",
          lat: "Polyphagotarsonemus latus",
          grup: "akar",
          renk: "#c9a23a",
          ic: "\u{1F577}\uFE0F",
          biyom: "Tar\u0131m",
          rol: "En b\xFCy\xFCk zararl\u0131: patates, tatl\u0131 patates, fasulye, biber, patl\u0131can",
          gercek: "Ekibi beyaz patatesten tatl\u0131 patatese ve lablab fasulyesine ge\xE7meye zorlad\u0131. Avc\u0131 akarlar sal\u0131nd\u0131 ama tutunamad\u0131.",
          M: 2e-9,
          omur: "10\u201315 g\xFCn",
          st: { tau: 4.5, fec: 5, dis: 0.8, mJ: 0.05, mA: 1 / 12, K: 3e7, zarar: !0, fecT: [25, 6.5] },
          met: { tip: "ekto", v20: 2e-6 },
          term: { Tmin: 10, Tmax: 36 },
          o2: { P50: 3, n: 3, Pk: 2 },
          model: "stage",
          N0: { a: 500, j: 500 },
          vals: [["Boy", "~0,2 mm, ~1\u20133 \xB5g"], ["Geli\u015Fim", "yumurtadan yeti\u015Fkine 18 \xB0C'de 7,4, 32 \xB0C'de 3,5 g\xFCn"], ["Yumurta / di\u015Fi", "18 \xB0C 16,5 \xB7 25 \xB0C 44,3 \xB7 32 \xB0C 13,3 (s\u0131cak geli\u015Fimi h\u0131zland\u0131r\u0131r ama yumurtay\u0131 azalt\u0131r)"], ["Di\u015Fi oran\u0131", "~%80"], ["Nesil", "y\u0131lda 15\u201330"], ["S\u0131cakl\u0131k", "25\u201330 \xB0C ve y\xFCksek nem en elveri\u015Fli"]],
          belirsiz: ["Bireysel O\u2082 \xF6l\xE7\xFClmemi\u015F; b\xF6cek-akar \xF6l\xE7ekleme denkleminden (~1 mL\xB7g\u207B\xB9\xB7saat\u207B\xB9) tahmin: ~0,002 \xB5L/saat."],
          kaynak: ["Gerson (1992) Exp. Appl. Acarol. 13:163\u2013178", "Ferreira ve ark. (2006) \xFCz\xFCmde s\u0131cakl\u0131k\u2013ya\u015Fam tablosu, Exp. Appl. Acarol.", "Silverstone & Nelson (1996) [kubbe zararl\u0131lar\u0131]"]
        },
        {
          id: "tetra",
          ad: "\u0130ki noktal\u0131 k\u0131rm\u0131z\u0131 \xF6r\xFCmcek",
          lat: "Tetranychus urticae",
          grup: "akar",
          renk: "#b3422f",
          ic: "\u{1F577}\uFE0F",
          biyom: "Tar\u0131m",
          rol: "Zararl\u0131: yaprak h\xFCcrelerini emer, a\u011F \xF6rer",
          gercek: "Kubbede g\xF6r\xFClen ikinci \xF6nemli akar zararl\u0131s\u0131.",
          M: 2e-8,
          omur: "2\u20134 hafta",
          st: { tau: 10, fec: 6, dis: 0.75, mJ: 0.04, mA: 1 / 20, K: 6e7, zarar: !0, fecT: [30, 6], kuruSever: !0 },
          met: { tip: "ekto", v20: 1e-5 },
          term: { Tmin: 11, Tmax: 40 },
          o2: { P50: 3, n: 3, Pk: 2 },
          model: "stage",
          N0: { a: 500, j: 500 },
          vals: [["K\xFCtle", "10\u201325 \xB5g"], ["Geli\u015Fim", "7\u201310 g\xFCn (25 \xB0C), s\u0131cakta 6 g\xFCn"], ["Yumurta", "80\u2013120 / di\u015Fi"], ["Nesil", "y\u0131lda 15\u201325"], ["S\u0131cakl\u0131k", "do\u011Furganl\u0131k 30 \xB0C'ye kadar artar, 35 \xB0C'de d\xFC\u015Fer; kuru hava patlamay\u0131 h\u0131zland\u0131r\u0131r"]],
          belirsiz: ["Bireysel O\u2082 tahmini."],
          kaynak: ["Sabelis (1981) Biological control of two-spotted spider mites", "CABI Invasive Species Compendium"]
        },
        {
          id: "ugur",
          ad: "U\u011Fur b\xF6ce\u011Fi",
          lat: "Hippodamia convergens",
          temsili: "Kubbede kullan\u0131lan t\xFCr belirtilmemi\u015F; biyolojik m\xFCcadelede en \xE7ok sat\u0131lan t\xFCr temsil\xEE se\xE7ildi.",
          grup: "b\xF6cek",
          renk: "#d9482b",
          ic: "\u{1F41E}",
          biyom: "Tar\u0131m",
          rol: "Biyolojik m\xFCcadele: akar ve yaprak biti avc\u0131s\u0131",
          gercek: "Zararl\u0131lara kar\u015F\u0131 sal\u0131nd\u0131 (Bilim ve Teknik 1992). Kal\u0131c\u0131 olup olmad\u0131\u011F\u0131 kaynaklarda net de\u011Fil.",
          M: 2e-5,
          omur: "1\u20133 ay (yeti\u015Fkin), k\u0131\u015Flayanlar ~1 y\u0131l",
          st: { tau: 25, fec: 15, dis: 0.5, mJ: 0.06, mA: 1 / 60, K: 2e4, avci: { av: ["tetra"], a: 1e-6, h: 0.02, donusum: 0.02 } },
          met: { tip: "ekto", v20: 0.012 },
          term: { Tmin: 12, Tmax: 36 },
          o2: { P50: 4, n: 3, Pk: 3 },
          model: "stage",
          N0: { a: 400, j: 0 },
          vals: [["K\xFCtle", "~20 mg"], ["Geli\u015Fim", "yumurta 3\u20135, larva 14\u201320, pupa ~7 g\xFCn"], ["Yumurta", "200\u20131.000 / di\u015Fi (av bolsa)"], ["Av", "larva ve yeti\u015Fkin g\xFCnde onlarca akar/biti"], ["O\u2082", "~0,012 mL/saat (20 \xB0C)"]],
          belirsiz: ["Kubbedeki t\xFCr ve sal\u0131m say\u0131s\u0131 bilinmiyor.", "Avlanma katsay\u0131s\u0131 (a, h) laboratuvar de\u011Ferlerinden kabaca \xF6l\xE7eklendi."],
          kaynak: ["Hodek, van Emden & Hon\u011Bk (2012) Ecology and Behaviour of the Ladybird Beetles", "Bergerot (1992) Bilim ve Teknik, \u015Eubat"]
        },
        {
          id: "tespih",
          ad: "Tespih b\xF6ce\u011Fi",
          lat: "Armadillidium vulgare",
          grup: "kabuklu",
          renk: "#6b7078",
          ic: "\u{1FAB2}",
          biyom: "Toprak, tar\u0131m",
          rol: "Ayr\u0131\u015Ft\u0131r\u0131c\u0131; tavuklara yem olarak yakaland\u0131",
          gercek: "Tavuklar tuza\u011Fa d\xFC\u015Fen tespih b\xF6cekleriyle beslendi.",
          M: 8e-5,
          omur: "2\u20133 y\u0131l (en \xE7ok 5)",
          st: { tau: 300, fec: 0.25, dis: 0.5, mJ: 4e-3, mA: 1 / 730, K: 12e4, yenen: "tavuk" },
          met: { tip: "ekto", v20: 9e-3 },
          term: { Tmin: 6, Tmax: 34 },
          o2: { P50: 6, n: 3, Pk: 5 },
          model: "stage",
          N0: { a: 1500, j: 1500 },
          vals: [["K\xFCtle", "50\u2013150 mg"], ["Kulu\xE7ka", "di\u015Finin kar\u0131n kesesinde 3\u20134 hafta"], ["Yavru", "20\u2013100 / bat\u0131n, y\u0131lda 1\u20132 bat\u0131n"], ["Ergenlik", "~1 y\u0131l"], ["O\u2082", "~0,01 mL/saat (20 \xB0C)"], ["Is\u0131", "> 32 \xB0C \xFCreme durur"]],
          belirsiz: ["Ba\u015Flang\u0131\xE7 say\u0131s\u0131 oyun varsay\u0131m\u0131."],
          kaynak: ["Sutton (1980) Woodlice", "Carefoot (1993) solunum \xF6l\xE7\xFCmleri"]
        },
        {
          id: "sivri",
          ad: "Sivrisinek",
          lat: "Culex quinquefasciatus",
          temsili: "Batakl\u0131k modeline bilerek sivrisinek kondu\u011Fu biliniyor; t\xFCr bilinmiyor.",
          grup: "b\xF6cek",
          renk: "#4a4a5a",
          ic: "\u{1F99F}",
          biyom: "Mangrov batakl\u0131\u011F\u0131",
          rol: "Batakl\u0131k besin zincirinin par\xE7as\u0131 (larvalar\u0131 bal\u0131k ve b\xF6cek yemi)",
          gercek: 'Florida mangrov modeli kurulurken "sivrisinekler bile" bilerek al\u0131nd\u0131 (Discovery 1991).',
          M: 3e-6,
          omur: "di\u015Fi 2\u20134 hafta",
          st: { tau: 12, fec: 25, dis: 0.5, mJ: 0.08, mA: 1 / 20, K: 1e5 },
          met: { tip: "ekto", v20: 4e-3 },
          term: { Tmin: 10, Tmax: 38 },
          o2: { P50: 4, n: 3, Pk: 3 },
          model: "stage",
          N0: { a: 500, j: 1e3 },
          vals: [["K\xFCtle", "2\u20135 mg"], ["Geli\u015Fim", "yumurta 1\u20132, larva 5\u20138, pupa 2 g\xFCn (27 \xB0C)"], ["Yumurta", "100\u2013300 / sal, kan emdikten sonra"], ["O\u2082", "~0,004 mL/saat"]],
          belirsiz: ["T\xFCr ve say\u0131 bilinmiyor."],
          kaynak: ["Clements (1992) The Biology of Mosquitoes", "Discovery Channel belgeseli (1991)"]
        },
        {
          id: "kaplumbaga",
          ad: "K\u0131z\u0131l ayakl\u0131 kaplumba\u011Fa",
          lat: "Chelonoidis carbonarius",
          temsili: 'Kaynaklar yaln\u0131zca "kaplumba\u011Fa" diyor; savan ve orman kenar\u0131 t\xFCr\xFC oldu\u011Fu i\xE7in temsil\xEE se\xE7ildi.',
          grup: "s\xFCr\xFCngen",
          renk: "#8b6b3a",
          ic: "\u{1F422}",
          biyom: "Savan, orman kenar\u0131",
          rol: "D\xFC\u015Fen meyve ve yaprakla beslenir, tohum ta\u015F\u0131r",
          gercek: "Kubbedeki ~40 kara omurgal\u0131s\u0131 t\xFCr\xFCnden biri. 25 omurgal\u0131 t\xFCr\xFCnden 19'u yok oldu.",
          M: 5,
          omur: "50+",
          ergen: 2190,
          gebe: 150,
          yavru: [2, 5, 15],
          dogumYil: 2,
          met: { tip: "ekto", v20: 90 },
          term: { Tmin: 15, Tmax: 40 },
          o2: { P50: 6, n: 3, Pk: 5 },
          siler: [3, 2, 0.03, 5e-4, 0.08],
          model: "ibm",
          N0: { d: 2, e: 2 },
          yabani: !0,
          vals: [["K\xFCtle", "4\u20139 kg"], ["\xD6m\xFCr", "50 y\u0131ldan fazla"], ["Ergenlik", "5\u20138 y\u0131l"], ["Kulu\xE7ka", "105\u2013200 g\xFCn"], ["Yumurta", "2\u201315 (ort. 5), y\u0131lda birka\xE7 kez"], ["O\u2082", "~90 mL/saat (5 kg, 20 \xB0C)"], ["Hipoksi", "s\xFCr\xFCngenler d\xFC\u015F\xFCk O\u2082'ye en dayan\u0131kl\u0131 omurgal\u0131lard\u0131r"]],
          belirsiz: ["T\xFCr ve say\u0131 bilinmiyor.", "2 y\u0131lda ergenli\u011Fe ula\u015Fmad\u0131\u011F\u0131 i\xE7in modelde \xFCreme olmaz."],
          kaynak: ["AnAge (Chelonoidis carbonarius)", "Bennett & Dawson (1976) Biology of the Reptilia 5"]
        },
        {
          id: "yilan",
          ad: "Y\u0131lan",
          lat: "Pantherophis guttatus",
          temsili: "Kaynaklar t\xFCr ad\u0131 vermiyor; fizyolojisi en iyi bilinen k\xFC\xE7\xFCk y\u0131lan temsil\xEE se\xE7ildi.",
          grup: "s\xFCr\xFCngen",
          renk: "#a0522d",
          ic: "\u{1F40D}",
          biyom: "Savan, ya\u011Fmur orman\u0131",
          rol: "Kemirgen ve kertenkele avc\u0131s\u0131",
          gercek: "Kara omurgal\u0131lar\u0131ndan biri; ak\u0131beti kaynaklarda tek tek yazm\u0131yor.",
          M: 0.9,
          omur: "15\u201320 (en \xE7ok 32)",
          ergen: 510,
          gebe: 60,
          yavru: [8, 12, 30],
          dogumYil: 1,
          met: { tip: "ekto", v20: 22 },
          term: { Tmin: 15, Tmax: 38 },
          o2: { P50: 6, n: 3, Pk: 5 },
          siler: [2, 3, 0.12, 2e-3, 0.25],
          model: "ibm",
          N0: { d: 2, e: 1 },
          yabani: !0,
          avK: { av: "kertenkele", k: 0.25, sabit: 2 },
          // avK: av sayısına bağlı taşıma kapasitesi K = 0,25·N_kertenkele + 2 (Gemini)
          vals: [["K\xFCtle", "~0,9 kg"], ["\xD6m\xFCr", "15\u201320 y\u0131l (kay\u0131tl\u0131 en uzun 32)"], ["Ergenlik", "16\u201318 ay"], ["Kulu\xE7ka", "35\u201368 g\xFCn"], ["Yumurta", "10\u201315, en \xE7ok 30; y\u0131lda 1\u20132 kez"], ["O\u2082", "~22 mL/saat (20 \xB0C, a\xE7; \xF6l\xE7\xFCm yok, s\xFCr\xFCngen \xF6l\xE7ekleme denkleminden); yemekten sonra 5\u201310 kat\u0131na \xE7\u0131kar"]],
          belirsiz: ["T\xFCr ve say\u0131 bilinmiyor."],
          kaynak: ["AnAge (Pantherophis guttatus)", "Andrews & Pough (1985) Physiol. Zool. 58:214\u2013231"]
        },
        {
          id: "kertenkele",
          ad: "Ye\u015Fil anolis",
          lat: "Anolis carolinensis",
          temsili: 'Kaynaklar "kertenkele" demiyor, "~40 kara t\xFCr\xFC" diyor; ya\u011Fmur orman\u0131na uygun k\xFC\xE7\xFCk kertenkele temsil\xEE se\xE7ildi.',
          grup: "s\xFCr\xFCngen",
          renk: "#5aa04a",
          ic: "\u{1F98E}",
          biyom: "Ya\u011Fmur orman\u0131",
          rol: "B\xF6cek avc\u0131s\u0131",
          gercek: "Kara omurgal\u0131lar\u0131ndan biri.",
          M: 5e-3,
          omur: "4\u20137 (do\u011Fada 1\u20132)",
          ergen: 255,
          gebe: 42,
          yavru: [1, 1, 2],
          dogumYil: 7,
          met: { tip: "ekto", v20: 0.6 },
          term: { Tmin: 15, Tmax: 41 },
          o2: { P50: 6, n: 3, Pk: 5 },
          siler: [4, 4, 0.4, 0.05, 0.8],
          model: "ibm",
          N0: { d: 15, e: 15 },
          yabani: !0,
          vals: [["K\xFCtle", "3\u20136 g"], ["\xD6m\xFCr", "4\u20137 y\u0131l"], ["Ergenlik", "8\u20139 ay"], ["Kulu\xE7ka", "35\u201349 g\xFCn"], ["Yumurta", "1\u20132 / sefer, y\u0131lda toplam 6\u20139"], ["O\u2082", "~0,6 mL/saat (20 \xB0C)"]],
          belirsiz: ["T\xFCr ve say\u0131 bilinmiyor."],
          kaynak: ["AnAge (Anolis carolinensis)", "Andrews & Pough (1985)"]
        },
        {
          id: "mercan",
          ad: "Beyin mercan\u0131",
          lat: "Pseudodiploria strigosa",
          temsili: `Kaynak "beyin mercan\u0131" diyor; Karayip'in yayg\u0131n t\xFCr\xFC temsil\xEE se\xE7ildi.`,
          grup: "mercan",
          renk: "#d9a36a",
          ic: "\u{1FAB8}",
          biyom: "Okyanus",
          rol: "Resif yap\u0131c\u0131; ortak ya\u015Fad\u0131\u011F\u0131 algler g\xFCnd\xFCz oksijen \xFCretir",
          gercek: 'Mercan kayb\u0131 beklenenden azd\u0131, mercanlar \xFCredi. Mercanlarda kaynaklar\u0131n "beyaz bant" dedi\u011Fi bir doku kayb\u0131 hastal\u0131\u011F\u0131 g\xF6r\xFCld\xFC. (Not: beyaz bant hastal\u0131\u011F\u0131 Karayipler\u2019de esas olarak dall\u0131 Acropora mercanlar\u0131nda g\xF6r\xFCl\xFCr; beyin mercan\u0131ndaki benzer tablo beyaz veba veya SCTLD olarak s\u0131n\u0131flan\u0131r.) pH kimyasal tamponla dengelendi.',
          M: null,
          omur: "y\xFCzy\u0131llar (koloni)",
          mc: { alan: 20, buyume: 0.03, R: 0.02, PR: 2.4, MMM: 29 },
          met: { tip: "mercan" },
          term: { Tmin: 18, Tmax: 33 },
          o2: { su: !0, P50: 3, n: 3, Pk: 2 },
          model: "mercan",
          vals: [["B\xFCy\xFCme", "yar\u0131\xE7apta y\u0131lda ~0,3\u20130,4 cm"], ["\xDCreme", "y\u0131lda bir kez toplu yumurta b\u0131rakma (yaz sonu, dolunaydan sonra)"], ["Karanl\u0131kta solunum", "~0,02 mL O\u2082 / cm\xB2 / saat"], ["Fotosentez", "g\xFCnd\xFCz br\xFCt \xFCretim solunumun 2\u20133 kat\u0131"], ["A\u011Farma", "en s\u0131cak ay ortalamas\u0131n\u0131 1 \xB0C a\u015Fan s\u0131cakl\u0131k 4 hafta s\xFCrerse (4 \xB0C-hafta) a\u011Farma, 8 \xB0C-haftada \xF6l\xFCm"]],
          belirsiz: ["Kubbedeki mercan alan\u0131 bilinmiyor (oyun: 20 m\xB2).", 'Kaynaklardaki "beyaz bant" ad\u0131 beyin mercan\u0131 i\xE7in tart\u0131\u015Fmal\u0131; modelde "doku kayb\u0131 hastal\u0131\u011F\u0131" (beyaz veba / SCTLD tipi) ayr\u0131 bir olay kart\u0131.'],
          kaynak: ["Edmunds & Davies (1986) Mar. Biol. 91:339\u2013347", "NOAA Coral Reef Watch: Degree Heating Weeks", "Nelson ve ark. (1994) Eos 75"]
        },
        {
          id: "istakoz",
          ad: "Dikenli istakoz",
          lat: "Panulirus argus",
          grup: "kabuklu",
          renk: "#c2532f",
          ic: "\u{1F99E}",
          biyom: "Okyanus",
          rol: 'Resif avc\u0131s\u0131; ekip "kilit y\u0131rt\u0131c\u0131" rol\xFCyle avlad\u0131',
          gercek: "Ekip okyanusta istakozlar\u0131 ve tetik bal\u0131klar\u0131n\u0131 avlayarak dengeyi korudu.",
          M: 1,
          omur: "15\u201320",
          ergen: 900,
          met: { tip: "ekto", v20: 30 },
          term: { Tmin: 16, Tmax: 35 },
          o2: { su: !0, P50: 3, n: 4, Pk: 3 },
          siler: [0, 1, 0.15, 5e-3, 0.2],
          model: "ibm",
          N0: { d: 3, e: 3 },
          yabani: !0,
          larvaYok: !0,
          vals: [["K\xFCtle", "0,5\u20131,5 kg"], ["\xD6m\xFCr", "15\u201320 y\u0131l"], ["Ergenlik", "2\u20133 y\u0131l"], ["Yumurta", "0,5\u20132 milyon / bat\u0131n, 3\u20134 hafta kar\u0131nda"], ["Larva", "6\u201312 ay a\xE7\u0131k denizde (filozoma)"], ["O\u2082 (\xF6l\xE7\xFCm)", "49,4 mg O\u2082/kg/saat \u2192 520 g bireyde 18 mL/saat, 1 kg'da ~30 mL/saat (20 \xB0C)"]],
          belirsiz: ["Say\u0131 bilinmiyor (oyun: 6)."],
          kaynak: ["FAO (Panulirus argus)", "Karayip dikenli istakozu solunum \xE7al\u0131\u015Fmas\u0131 (PubMed 17354395)"]
        },
        {
          id: "tetik",
          ad: "Tetik bal\u0131\u011F\u0131",
          lat: "Balistes vetula",
          temsili: "Kaynak t\xFCr ad\u0131 vermiyor; Karayip resifinin tipik tetik bal\u0131\u011F\u0131 temsil\xEE se\xE7ildi.",
          grup: "bal\u0131k",
          renk: "#3b6e8f",
          ic: "\u{1F420}",
          biyom: "Okyanus",
          rol: "Kirpi denizi ve kabuklu avc\u0131s\u0131; resifte y\u0131rt\u0131c\u0131",
          gercek: "Ekip avlayarak say\u0131s\u0131n\u0131 kontrol etti.",
          M: 1,
          omur: "10\u201315",
          ergen: 600,
          met: { tip: "ekto", v20: 55 },
          term: { Tmin: 18, Tmax: 34 },
          o2: { su: !0, P50: 3, n: 4, Pk: 3.5 },
          siler: [0, 1, 0.12, 5e-3, 0.2],
          model: "ibm",
          N0: { d: 3, e: 3 },
          yabani: !0,
          larvaYok: !0,
          vals: [["K\xFCtle", "0,5\u20132 kg"], ["\xD6m\xFCr", "10\u201315 y\u0131l"], ["Ergenlik", "1\u20132 y\u0131l"], ["Yumurta", "dipte yuva, ~1 g\xFCnde a\xE7\u0131l\u0131r; larvalar a\xE7\u0131k denizde"], ["O\u2082", "~55 mL/saat (1 kg, 20 \xB0C)"], ["Hipoksi", "resif bal\u0131\u011F\u0131: < 4 mg/L ve > 30 \xB0C birlikte \xF6l\xFCmc\xFCl"]],
          belirsiz: ["T\xFCr ve say\u0131 bilinmiyor.", "T\xFCre \xF6zg\xFC O\u2082 \xF6l\xE7\xFCm\xFC bulunamad\u0131; resif bal\u0131\u011F\u0131 ortalamas\u0131."],
          kaynak: ["FishBase (Balistes vetula)", "Nilsson & \xD6stlund-Nilsson (2008) resif bal\u0131\u011F\u0131 hipoksisi"]
        },
        // ---- oyuncunun salabileceği avcı akarlar (başlangıçta kubbede yok; N0 = 0). Parametreler T: literatürden kabaca; avlanma katsayıları ölçeklendi.
        {
          id: "phyto",
          ad: "Avc\u0131 akar (Phytoseiulus persimilis)",
          lat: "Phytoseiulus persimilis",
          grup: "akar",
          renk: "#d0602a",
          ic: "\u{1F577}\uFE0F",
          biyom: "Tar\u0131m",
          salinan: !0,
          rol: "Biyolojik m\xFCcadele: yaln\u0131z k\u0131rm\u0131z\u0131 \xF6r\xFCmcek (Tetranychus) yer; av bitince a\xE7l\u0131ktan \xF6l\xFCr",
          M: 3e-8,
          omur: "~3\u20134 hafta",
          st: { tau: 5, fec: 3, dis: 0.8, mJ: 0.04, mA: 1 / 25, K: 5e6, nem: [66, 5], avci: { av: ["tetra"], a: 1e-6, h: 0.05, donusum: 0.05 } },
          met: { tip: "ekto", v20: 1e-5 },
          term: { Tmin: 10, Tmax: 33 },
          o2: { P50: 3, n: 3, Pk: 2 },
          model: "stage",
          N0: { a: 0, j: 0 },
          // nem: yumurta açılma oranı lojistik [RH50, eğim]. %60 altında yumurtalar büzüşür, en iyi %75 üstü (UConn IPM); N. cucumeris kuru havaya daha dayanıklı (WUR karşılaştırması)
          belirsiz: ["Nem e\u015Fi\u011Fi yakla\u015F\u0131k (T): %45 nemde a\xE7\u0131lma ~%12. Yeti\u015Fkin g\xFCnde ~20 k\u0131rm\u0131z\u0131 \xF6r\xFCmcek (yumurta/gen\xE7) yer: h = 0,05 g\xFCn. Geli\u015Fim 25 \xB0C'de ~5 g\xFCn, g\xFCnde ~3 yumurta.", "Avlanma katsay\u0131s\u0131 a \xF6l\xE7eklendi (T)."]
        },
        {
          id: "cucu",
          ad: "Avc\u0131 akar (Neoseiulus cucumeris)",
          lat: "Neoseiulus cucumeris",
          grup: "akar",
          renk: "#c8b070",
          ic: "\u{1F577}\uFE0F",
          biyom: "Tar\u0131m",
          salinan: !0,
          rol: "Biyolojik m\xFCcadele: yass\u0131 akar ve trips yer; polen ile de bir s\xFCre ya\u015Far",
          M: 2e-8,
          omur: "~4 hafta",
          st: { tau: 8, fec: 2, dis: 0.7, mJ: 0.04, mA: 1 / 30, K: 8e6, nem: [57, 5], avci: { av: ["broad"], a: 6e-7, h: 0.12, donusum: 0.08 } },
          met: { tip: "ekto", v20: 8e-6 },
          term: { Tmin: 10, Tmax: 34 },
          o2: { P50: 3, n: 3, Pk: 2 },
          model: "stage",
          N0: { a: 0, j: 0 },
          belirsiz: ["Nem e\u015Fi\u011Fi yakla\u015F\u0131k (T): %45 nemde a\xE7\u0131lma ~%50. G\xFCnde ~8 yass\u0131 akar: h = 0,12 g\xFCn; geli\u015Fim 25 \xB0C'de ~8 g\xFCn; g\xFCnde ~2 yumurta (T)."]
        }
      ];
      for (let sp of SP)
        if (sp.biyomAd = sp.biyom, sp.grupAd = sp.grup, !TR && HAYVAN_EN[sp.id]) {
          let e = HAYVAN_EN[sp.id];
          for (let k of ["ad", "rol", "gercek", "omur", "temsili", "vals", "belirsiz"]) e[k] != null && (sp[k] = e[k]);
          sp.biyomAd = e.biyom || sp.biyom, sp.grupAd = GRUP_EN[sp.grup] || sp.grup, sp.lat = kaynakEn(sp.lat), sp.kaynak && (sp.kaynak = sp.kaynak.map(kaynakEn));
        }
      HAYVAN_TURLERI = SP;
    }
  });

  // src/model.js
  var require_model = __commonJS({
    "src/model.js"(exports, module) {
      var PL2 = [
        // id, ad, lat, yol, biyom, alan, Pmax(brüt yaprak), Tmin,Topt,Tmax, LAI, W (mol C/m² canlı biyokütle), rm (1/gün, 25°C), akar duyarlı, bayraklar
        { id: "tatlipatates", ad: "Tatl\u0131 patates", lat: "Ipomoea batatas", yol: "C3", biyom: "tarim", alan: 500, Pmax: 25, T: [10, 30, 42], LAI: 2.5, W: 30, rm: 0.01, akar: 1, f: { Pmax: "T", T: "\xD6", LAI: "\xD6", alan: "T" } },
        { id: "muz", ad: "Muz", lat: "Musa AAA", yol: "C3", biyom: "tarim", alan: 250, Pmax: 20, T: [12, 28, 40], LAI: 2.6, W: 90, rm: 5e-3, f: { Pmax: "L", T: "T", LAI: "\xD6", alan: "T" } },
        { id: "papaya", ad: "Papaya", lat: "Carica papaya", yol: "C3", biyom: "tarim", alan: 150, Pmax: 23, T: [12, 28, 40], LAI: 2.5, W: 70, rm: 5e-3, f: { Pmax: "L", T: "T", LAI: "T", alan: "T" } },
        { id: "pancar", ad: "Pancar", lat: "Beta vulgaris", yol: "C3", biyom: "tarim", alan: 150, Pmax: 30, T: [5, 22, 35], LAI: 3, W: 25, rm: 0.01, f: { Pmax: "\xD6", T: "L", LAI: "T", alan: "T" } },
        { id: "pirinc", ad: "Pirin\xE7", lat: "Oryza sativa", yol: "C3", biyom: "tarim", alan: 186, Pmax: 25, T: [12, 28, 40], LAI: 4, W: 25, rm: 0.01, f: { Pmax: "\xD6", T: "L", LAI: "\xD6", alan: "B" } },
        { id: "bugday", ad: "Bu\u011Fday", lat: "Triticum aestivum", yol: "C3", biyom: "tarim", alan: 150, Pmax: 22, T: [3, 22, 35], LAI: 4.4, W: 25, rm: 0.01, f: { Pmax: "L", T: "L", LAI: "\xD6", alan: "T" } },
        { id: "sorgum", ad: "Sorgum", lat: "Sorghum bicolor", yol: "C4", biyom: "tarim", alan: 150, Pmax: 34, T: [12, 33, 44], LAI: 2.4, W: 30, rm: 0.01, f: { Pmax: "\xD6", T: "L", LAI: "\xD6", alan: "T" } },
        { id: "yerfistigi", ad: "Yer f\u0131st\u0131\u011F\u0131", lat: "Arachis hypogaea", yol: "C3", biyom: "tarim", alan: 120, Pmax: 30, T: [10, 28, 40], LAI: 5, W: 25, rm: 0.01, akar: 0, f: { Pmax: "\xD6", T: "L", LAI: "\xD6", alan: "T" } },
        { id: "lablab", ad: "Lablab fasulyesi", lat: "Lablab purpureus", yol: "C3", biyom: "tarim", alan: 100, Pmax: 24, T: [10, 28, 40], LAI: 3, W: 25, rm: 0.01, akar: 1, f: { Pmax: "T", T: "T", LAI: "T", alan: "T" } },
        { id: "patates", ad: "Beyaz patates", lat: "Solanum tuberosum", yol: "C3", biyom: "tarim", alan: 100, Pmax: 22, T: [5, 20, 32], LAI: 3, W: 25, rm: 0.01, akar: 1, f: { Pmax: "T", T: "L", LAI: "L", alan: "T" } },
        { id: "kahve", ad: "Kahve", lat: "Coffea arabica", yol: "C3", biyom: "orman", alan: 40, Pmax: 11, T: [12, 23, 34], LAI: 3, W: 120, rm: 3e-3, f: { Pmax: "\xD6", T: "L", LAI: "T", alan: "T" } },
        { id: "azolla", ad: "Azolla (su e\u011Freltisi)", lat: "Azolla sp.", yol: "Sucul", biyom: "tarim", alan: 100, Pmax: 15, T: [10, 25, 35], LAI: 1.5, W: 8, rm: 0.015, f: { Pmax: "T", T: "T", LAI: "T", alan: "T" } },
        { id: "leucaena", ad: "Leucaena a\u011Fac\u0131", lat: "Leucaena leucocephala", yol: "C3", biyom: "orman", alan: 900, Pmax: 17, T: [12, 30, 42], LAI: 5, W: 350, rm: 15e-4, f: { Pmax: "\xD6", T: "T", LAI: "T", alan: "T" } },
        { id: "sabahsefasi", ad: "Sabah sefas\u0131", lat: "Ipomoea spp.", yol: "C3", biyom: "orman", alan: 300, Pmax: 22, T: [10, 30, 42], LAI: 3, W: 40, rm: 8e-3, sarmasik: 1, f: { Pmax: "T", T: "T", LAI: "T", alan: "T" } },
        { id: "carkifelek", ad: "\xC7ark\u0131felek", lat: "Passiflora spp.", yol: "C3", biyom: "orman", alan: 300, Pmax: 22, T: [10, 28, 40], LAI: 3, W: 50, rm: 8e-3, sarmasik: 1, f: { Pmax: "\xD6", T: "T", LAI: "T", alan: "T" } },
        { id: "mangrov", ad: "K\u0131rm\u0131z\u0131 mangrov", lat: "Rhizophora mangle", yol: "C3", biyom: "bataklik", alan: 350, Pmax: 10, T: [15, 28, 38], LAI: 4, W: 400, rm: 12e-4, f: { Pmax: "\xD6", T: "T", LAI: "T", alan: "T" } },
        { id: "savanotu", ad: "Savan otu", lat: "Hyparrhenia rufa (temsil\xEE)", yol: "C4", biyom: "savan", alan: 1100, Pmax: 30, T: [12, 33, 45], LAI: 2.5, W: 45, rm: 8e-3, f: { Pmax: "T", T: "L", LAI: "T", alan: "T" } },
        { id: "kaktus", ad: "Sis \xE7\xF6l\xFC bitkileri", lat: "Opuntia / Agave (temsil\xEE)", yol: "CAM", biyom: "col", alan: 700, Pmax: 0, cam: 0.3, T: [5, 25, 40], LAI: 0, W: 150, rm: 2e-3, f: { Pmax: "L", T: "T", LAI: "U/D", alan: "T" } },
        { id: "susumbulu", ad: "Su s\xFCmb\xFCl\xFC", lat: "Eichhornia crassipes", yol: "Sucul", biyom: "bataklik", alan: 40, Pmax: 34, T: [12, 30, 40], LAI: 4, W: 30, rm: 0.012, f: { Pmax: "\xD6", T: "T", LAI: "T", alan: "T" } },
        { id: "alg", ad: "Resif alg hal\u0131s\u0131", lat: "Kar\u0131\u015F\u0131k turf algleri", yol: "Sucul", biyom: "okyanus", alan: 400, Pmax: 15, T: [18, 27, 33], LAI: 1.5, W: 15, rm: 0.02, su: 0.5, f: { Pmax: "T", T: "T", LAI: "U/D", alan: "T" } }
      ], ATM = { nAir: 834e4, Vm: 0.0245 }, HK = { bugday: 1, papaya: 1, lablab: 1, pancar: 0.5, pirinc: 0.5 }, HM = { patates: 1, pancar: 1, lablab: 0.5, pirinc: 0.3 }, hastYuk = (h, id) => h ? typeof h == "number" ? h : Math.min(1, h.kul * (HK[id] || 0) + h.mil * (HM[id] || 0)) : 0;
      function betaT(T, [a0, o, x]) {
        if (T <= a0 || T >= x) return 0;
        let b = 1, a = (o - a0) / (x - o) * b;
        return Math.pow((T - a0) / (o - a0), a) * Math.pow((x - T) / (x - o), b);
      }
      function c3fac(Cppm, Opct) {
        let Ci = 0.7 * Cppm, O = Opct * 10, G = 42.75 * O / 210, Kc = 404.9, Ko = 278.4, Ac = (Ci - G) / (Ci + Kc * (1 + O / Ko)), Aj = (Ci - G) / (4 * Ci + 8 * G), Ci0 = 280, G0 = 42.75, Ac0 = (Ci0 - G0) / (Ci0 + Kc * (1 + 210 / Ko)), Aj0 = (Ci0 - G0) / (4 * Ci0 + 8 * G0);
        return { fC: Math.max(0, Ac / Ac0), fJ: Math.max(0, Aj / Aj0) };
      }
      function c4fac(C) {
        return C / (C + 130) / (400 / 530);
      }
      function camfac(C) {
        return C / (C + 300) / (400 / 700);
      }
      function nrh(I, a, P) {
        let s = a * I + P;
        return (s - Math.sqrt(Math.max(0, s * s - 4 * 0.7 * a * I * P))) / (2 * 0.7);
      }
      var GL = [0.04691, 0.23077, 0.5, 0.76923, 0.95309], GW = [0.11846, 0.23931, 0.28444, 0.23931, 0.11846];
      function canopyDay(p, PARmax, DL, Tday, C, O, stress) {
        if (p.yol === "CAM") {
          let DLIin = PARmax * DL * 3600 * 2 / Math.PI / 1e6;
          return p.cam * (DLIin / (DLIin + 8)) * betaT(Tday - 6, p.T) * Math.min(1.3, camfac(C)) * stress;
        }
        let fa = 1, fp = 1;
        if (p.yol === "C4")
          fa = fp = Math.min(1.25, c4fac(C));
        else {
          let r = c3fac(C, O), ac = (x) => x > 1 ? 1 + 0.85 * (x - 1) : x;
          fa = ac(r.fJ), fp = ac(Math.min(r.fC, r.fJ));
        }
        let alpha = (p.yol === "C4" ? 0.055 : 0.05) * fa, Pm = p.Pmax * fp * betaT(Tday, p.T) * stress, k = 0.5;
        if (Pm <= 0) return 0;
        let s = 0;
        for (let h = 0; h < 12; h++) {
          let I0 = PARmax * Math.sin(Math.PI * (h + 0.5) / 12) * (p.su || 1), c = 0;
          for (let j = 0; j < 5; j++) {
            let L = GL[j] * p.LAI, I = k * I0 * Math.exp(-k * L);
            c += GW[j] * nrh(I, alpha, Pm);
          }
          s += c * p.LAI;
        }
        return s / 12 * DL * 3600 / 1e6;
      }
      function makeWorld(o = {}) {
        let S = Object.assign({ gun: 730, trans: 0.45, Tm: 25.5, Ta: 3.5, soil: 1, rq: 1, prune: 0.5, akar: 0.5, injection: !0, beton: 0.8, insan: 8, hayvan: 232, C0: 500 }, o), doy0 = 269, W = { S, d: 0, nO2: 0.209 * ATM.nAir, C: S.C0, soilC: 1, vineX: 0, out: [], per: PL2.map(() => []) }, humans = S.insan * 26.3;
        return W.step = function(ctl = {}) {
          let d = W.d, akar = ctl.akar != null ? ctl.akar : S.akar, doy = (doy0 + d) % 365, ang = 2 * Math.PI * (doy - 172) / 365, DLIout = 35.25 + 18.45 * Math.cos(ang), DL = 12 + 2.2 * Math.cos(ang), trans = S.trans * (ctl.glass || 1) * (ctl.bulutK || 1), DLIin = DLIout * trans, PARmax = DLIin * 1e6 * Math.PI / (2 * DL * 3600), Tm = S.Tm + S.Ta * Math.cos(ang - 0.3), Tday = Tm + 3, O = 100 * W.nO2 / ATM.nAir;
          W.vineX += 4e-3 * (1 - S.prune) * (1 - W.vineX) - 2e-3 * S.prune * W.vineX, W.vineX = Math.max(0, Math.min(1, W.vineX));
          let vineX = W.vineX, area = PL2.map((p) => p.sarmasik ? p.alan * (1 + 1.5 * vineX) : p.id === "savanotu" ? p.alan * (1 - 0.5 * vineX) : p.alan), fTs = Math.pow(2, (Tm + (ctl.dTsoil || 0) - 25) / 10), Rh = S.soil * W.soilC * 1830 * fTs * (ctl.rhKat != null ? ctl.rhKat : 1), Ra = PL2.map((p, i) => p.rm * p.W * Math.pow(2, (Tm - 25) / 10) * area[i]), sumRa = Ra.reduce((a, b) => a + b, 0), animals = S.hayvan * Math.pow(2, (Tm - 25) / 10), src = sumRa + Rh * S.rq + (humans + animals) * 0.85, kB = 0.75 * S.beton * Math.exp(-d / 900) * (ctl.betonKat != null ? ctl.betonKat : 1), hF = (p) => 1 - 0.5 * hastYuk(ctl.hastalik, p.id), gE = 1 + (ctl.gppEk || 0), kK = (p) => p.biyom === "col" ? 1 + 1.5 * (ctl.colSu || 0) : p.id === "savanotu" && ctl.savKat != null ? ctl.savKat : 1, gppAt = (c) => PL2.map((p, i) => canopyDay(p, PARmax, DL, Tday, c, O, (p.akar ? 1 - 0.35 * akar * p.akar : 1) * hF(p)) * area[i] * gE * kK(p)), ppm = ATM.nAir * 1e-6, gS = null, scrubbed = 0, C = W.C;
          for (let k = 0; k < 4; k++) {
            let g2 = gppAt(C), G2 = g2.reduce((a, b) => a + b, 0), gnet = G2 - 0.25 * Math.max(0, G2 - sumRa), sc = Math.min(ctl.scrub || 0, Math.max(0, (C - 400) * ppm * 4));
            scrubbed += sc / 4;
            let dC = (src - gnet - kB * C - (C > 3500 ? 40 * (C - 3500) : 0) - sc - (ctl.cEk || 0)) / ppm;
            C = Math.max(150, C + dC / 4), gS = g2;
          }
          W.C = C;
          let g = gS, G = g.reduce((a, b) => a + b, 0), Rg = g.map((x, i) => 0.25 * Math.max(0, x - Ra[i])), sumRg = Rg.reduce((a, b) => a + b, 0), dO2 = G - sumRa - sumRg - Rh - humans - animals;
          W.nO2 += dO2, W.soilC -= Rh / S.soil / 5e6, S.injection && d === 480 && (W.nO2 = 0.19 * ATM.nAir);
          let rec = {
            d,
            O: 100 * W.nO2 / ATM.nAir,
            C,
            G,
            Ra: sumRa + sumRg,
            Rh,
            hum: humans,
            ani: animals,
            beton: kB * C,
            DLIin,
            Tm,
            vine: vineX,
            trans,
            sumRa,
            src,
            scrubbed,
            net: G - sumRa - sumRg,
            pl: g.map((x, i) => x - Ra[i] - Rg[i]),
            // bitki başına net üretim (mol C/gün): yiyecek hesabı için
            // akar olmasaydı duyarlı bitkilerin net üretimi ne kadar fazla olurdu (aynı gün koşullarında; büyüme solunumu %25 düşülür)
            plAkarsiz: PL2.map((p, i) => p.akar ? 0.75 * (canopyDay(p, PARmax, DL, Tday, C, O, hF(p)) * area[i] - g[i]) : 0)
          };
          return W.out.push(rec), d % 5 === 0 && PL2.forEach((p, i) => W.per[i].push({ d, g: g[i], net: g[i] - Ra[i] - Rg[i], a: area[i] })), W.d++, rec;
        }, W;
      }
      function simulate(o = {}) {
        let W = makeWorld(o);
        for (let d = 0; d < W.S.gun; d++) W.step();
        return { out: W.out, per: W.per };
      }
      typeof module < "u" && (module.exports = { PL: PL2, simulate, makeWorld, canopyDay, c3fac, ATM });
    }
  });

  // src/kesif.js
  var import_model, BIYOMLAR, TURLER, BIYOM_KART, EN_BIYOM, EN_TUR, EN_LAT, EN_BIYOM_KART, EN_SAHA, SAHA_NOTU, init_kesif = __esm({
    "src/kesif.js"() {
      import_model = __toESM(require_model());
      init_dil();
      BIYOMLAR = {
        orman: { ad: "Ya\u011Fmur orman\u0131", sorumlu: "Ece", renk: "#3f8f4f" },
        okyanus: { ad: "Okyanus ve mercan resifi", sorumlu: "Deniz", renk: "#159a9c" },
        bataklik: { ad: "Mangrov batakl\u0131\u011F\u0131", sorumlu: "Deniz", renk: "#5a7a4a" },
        savan: { ad: "Savan", sorumlu: "Ece", renk: "#b0a040" },
        col: { ad: "Sis \xE7\xF6l\xFC", sorumlu: "Ece", renk: "#c9a86a" },
        tarim: { ad: "Tar\u0131m alan\u0131", sorumlu: "Ada", renk: "#7aa83a" },
        yasam: { ad: "Ya\u015Fam alan\u0131", sorumlu: "Hakan", renk: "#8a94a6" }
      }, TURLER = {
        leucaena: {
          ad: "Leucaena a\u011Fac\u0131",
          lat: "Leucaena leucocephala",
          biyom: "orman",
          pl: "leucaena",
          rol: 'H\u0131zl\u0131 b\xFCy\xFCyen "bak\u0131c\u0131" a\u011Fa\xE7: gen\xE7 ormana g\xF6lge verir, k\xF6kleriyle havadan azot ba\u011Flar.',
          gercek: "Orman\u0131n ilk y\u0131llar\u0131nda \xFCst \xF6rt\xFCy\xFC h\u0131zla kapatmas\u0131 i\xE7in dikildi; kubbenin en b\xFCy\xFCk biyok\xFCtle depolar\u0131ndan biri oldu."
        },
        ceiba: {
          ad: "Kapok a\u011Fac\u0131",
          lat: "Ceiba pentandra",
          biyom: "orman",
          rol: "Orman\u0131n en y\xFCksek a\u011Fac\u0131 olmaya aday; alt\u0131ndaki katmanlara nemli, g\xF6lgeli bir mikroiklim verir.",
          gercek: "Orman\u0131n \xFCst \xF6rt\xFCs\xFC i\xE7in se\xE7ilen a\u011Fa\xE7lardand\u0131; tavan y\xFCksekli\u011Fi s\u0131n\u0131rl\u0131 oldu\u011Fundan uzun a\u011Fa\xE7lar\u0131n boyu s\xFCrekli izlendi."
        },
        cecropia: {
          ad: "Cecropia",
          lat: "Cecropia peltata",
          biyom: "orman",
          rol: "I\u015F\u0131k bo\u015Fluklar\u0131n\u0131 ilk dolduran \xF6nc\xFC a\u011Fa\xE7; b\xFCy\xFCk yapraklar\u0131yla h\u0131zla karbon ba\u011Flar.",
          gercek: "Beklenenden h\u0131zl\u0131 b\xFCy\xFCd\xFC; kubbedeki r\xFCzg\xE2rs\u0131z ortamda g\xF6vdesi zay\u0131f kald\u0131 (r\xFCzg\xE2r yokken a\u011Fa\xE7lar sa\u011Flam doku yapm\u0131yor)."
        },
        muz: {
          ad: "Muz",
          lat: "Musa AAA",
          biyom: "orman",
          pl: "muz",
          rol: "Dev yapraklar\u0131yla en h\u0131zl\u0131 CO\u2082 emicilerden; ekibin en \xF6nemli meyvesi.",
          gercek: "\u0130ki y\u0131lda ~2.170 kg muz hasat edildi; ki\u015Fi ba\u015F\u0131 g\xFCnde ~220 kcal, tatl\u0131 patatesten sonra ikinci kaynak."
        },
        papaya: {
          ad: "Papaya",
          lat: "Carica papaya",
          biyom: "orman",
          pl: "papaya",
          rol: "Y\u0131l boyu meyve veren h\u0131zl\u0131 a\u011Fa\xE7; \xE7i\xE7ekleri b\xF6cek tozla\u015Fmas\u0131na muhta\xE7.",
          gercek: "Tozla\u015Ft\u0131r\u0131c\u0131lar kaybolunca ekip papaya ve kabak \xE7i\xE7eklerini f\u0131r\xE7ayla elle tozla\u015Ft\u0131rd\u0131."
        },
        sabahsefasi: {
          ad: "Sabah sefas\u0131",
          lat: "Ipomoea spp.",
          biyom: "orman",
          pl: "sabahsefasi",
          rol: "H\u0131zl\u0131 sarma\u015F\u0131k: CO\u2082'yi \xE7abuk ba\u011Flar ama a\u011Fa\xE7lar\u0131 sar\u0131p g\xF6lgeler.",
          gercek: "Kubbenin ba\u015F belas\u0131 oldu; orman\u0131 ve savan\u0131 sard\u0131, ekip haftalarca sarma\u015F\u0131k budad\u0131."
        },
        pachira: {
          ad: "Guyana kestanesi",
          lat: "Pachira aquatica",
          biyom: "orman",
          temsili: !0,
          rol: "Nehir k\u0131y\u0131s\u0131 a\u011Fac\u0131; \u0131slak topra\u011Fa dayan\u0131r, orman ile batakl\u0131k aras\u0131nda ge\xE7i\u015F kurar.",
          gercek: "Kubbenin orman listesinde bu t\xFCr\xFCn bulundu\u011Fu kaynaklarda do\u011Frulanmad\u0131; sahnede \u0131slak orman a\u011Fa\xE7lar\u0131n\u0131 temsil ediyor."
        },
        egrelti: {
          ad: "E\u011Frelti",
          lat: "Pteridophyta (temsil\xEE)",
          biyom: "orman",
          temsili: !0,
          rol: "Orman taban\u0131n\u0131n g\xF6lge sever bitkisi; nemi tutar, topra\u011F\u0131 \xF6rter.",
          gercek: "Orman taban\u0131na g\xF6lge sever bitkiler dikildi; tek tek t\xFCr adlar\u0131 kaynaklarda bu ayr\u0131nt\u0131da yok."
        },
        kahve: {
          ad: "Kahve",
          lat: "Coffea arabica",
          biyom: "orman",
          pl: "kahve",
          rol: "G\xF6lgede yeti\u015Fen \xE7al\u0131; ekibin k\xFC\xE7\xFCk ama sevilen keyif \xFCr\xFCn\xFC.",
          gercek: "Kubbede kahve yeti\u015Fti; azd\u0131 ama ekip i\xE7in moral kayna\u011F\u0131yd\u0131."
        },
        savanotu: {
          ad: "Savan otu",
          lat: "Hyparrhenia rufa (temsil\xEE)",
          biyom: "savan",
          pl: "savanotu",
          temsili: !0,
          rol: "C4 otu: s\u0131cakta ve g\xFC\xE7l\xFC \u0131\u015F\u0131kta verimli; kurakta kurur, nemde h\u0131zla ye\u015Ferir.",
          gercek: "Savan otlar\u0131 geli\u015Fti ama sarma\u015F\u0131klar savan\u0131 da sard\u0131; ekip s\u0131k s\u0131k temizlik yapt\u0131."
        },
        akasya: {
          ad: "Akasya",
          lat: "Acacia spp. (temsil\xEE)",
          biyom: "savan",
          temsili: !0,
          rol: "Savan\u0131n tek t\xFCk a\u011Fac\u0131; k\xF6k\xFCndeki bakterilerle havadan azot ba\u011Flar.",
          gercek: "Sahnedeki a\u011Fa\xE7lar savan a\u011Fa\xE7lar\u0131n\u0131 temsil ediyor; kubbedeki t\xFCr listesi kaynaklarda bu ayr\u0131nt\u0131da yok."
        },
        mangrov: {
          ad: "K\u0131rm\u0131z\u0131 mangrov",
          lat: "Rhizophora mangle",
          biyom: "bataklik",
          pl: "mangrov",
          rol: "Destek k\xF6kleriyle \xE7amuru tutar, tuzlu ile tatl\u0131 su aras\u0131nda ge\xE7i\u015Fi s\xFCzer.",
          gercek: "Batakl\u0131k bir k\u0131y\u0131 batakl\u0131\u011F\u0131ndan getirilen toprak ve bitkilerle kuruldu; mangrovlar tutundu."
        },
        susumbulu: {
          ad: "Su s\xFCmb\xFCl\xFC",
          lat: "Eichhornia crassipes",
          biyom: "bataklik",
          pl: "susumbulu",
          rol: "Y\xFCzen bitki: suyu s\xFCzer, fazla azot ve fosforu tutar; \xE7ok h\u0131zl\u0131 \xE7o\u011Fal\u0131r.",
          gercek: "At\u0131k su ar\u0131tma batakl\u0131\u011F\u0131nda suyu temizlemek i\xE7in kullan\u0131ld\u0131; fazlas\u0131 hasat edilip hayvanlara yem oldu."
        },
        kaktus: {
          ad: "Kakt\xFCs ve agav",
          lat: "Opuntia / Agave (temsil\xEE)",
          biyom: "col",
          pl: "kaktus",
          temsili: !0,
          rol: "CAM bitkileri: stomalar\u0131n\u0131 gece a\xE7ar, g\xFCnd\xFCz suyu korur; CO\u2082'yi gece ba\u011Flar.",
          gercek: "\xC7\xF6l beklenenden nemli kald\u0131 (sis ve yo\u011Fu\u015Fma); kurak\xE7\u0131l bitkilerin bir k\u0131sm\u0131 \xE7\xFCr\xFCd\xFC, yerlerine otlar yay\u0131ld\u0131."
        },
        buzbitkisi: {
          ad: "Buz bitkisi",
          lat: "Mesembryanthemum crystallinum",
          biyom: "col",
          temsili: !0,
          rol: "Yapra\u011F\u0131ndaki kristal gibi h\xFCcrelerde su ve tuz depolar; kurakta CAM'e ge\xE7er.",
          gercek: "Sis \xE7\xF6l\xFC k\u0131y\u0131 \xE7\xF6llerini \xF6rnek ald\u0131; bu t\xFCr\xFCn kubbede bulundu\u011Fu kaynaklarda do\u011Frulanmad\u0131."
        },
        tatlipatates: {
          ad: "Tatl\u0131 patates",
          lat: "Ipomoea batatas",
          biyom: "tarim",
          pl: "tatlipatates",
          rol: "Kubbenin bir numaral\u0131 kalori kayna\u011F\u0131; yapra\u011F\u0131 da yenir. Yass\u0131 akara en duyarl\u0131 \xFCr\xFCn.",
          gercek: "\u0130ki y\u0131lda ~2.765 kg; ki\u015Fi ba\u015F\u0131 g\xFCnde ~494 kcal. Ekip o kadar \xE7ok yedi ki baz\u0131lar\u0131n\u0131n teni turuncumsu oldu (beta karoten)."
        },
        bugday: {
          ad: "Bu\u011Fday",
          lat: "Triticum aestivum",
          biyom: "tarim",
          pl: "bugday",
          rol: "Ekmek ve tah\u0131l; d\xFC\u015F\xFCk k\u0131\u015F \u0131\u015F\u0131\u011F\u0131nda verimi sert d\xFC\u015Fer.",
          gercek: "K\u0131\u015F \u0131\u015F\u0131\u011F\u0131 yetmedi, verim d\xFC\u015F\xFCk kald\u0131; elle harmanlamak \xE7ok emek istedi."
        },
        pirinc: {
          ad: "Pirin\xE7",
          lat: "Oryza sativa",
          biyom: "tarim",
          pl: "pirinc",
          rol: "Su alt\u0131ndaki tarlada yeti\u015Fir; tarlada Azolla ve bal\u0131kla birlikte.",
          gercek: "Pirin\xE7 tarlalar\u0131nda su e\u011Freltisi (Azolla) ve tilapya birlikte yeti\u015Ftirildi."
        },
        lablab: {
          ad: "Lablab fasulyesi",
          lat: "Lablab purpureus",
          biyom: "tarim",
          pl: "lablab",
          rol: "Topra\u011Fa azot ba\u011Flar; ekibin bitkisel proteini. Yapraklar\u0131 ke\xE7ilere yem.",
          gercek: "Ki\u015Fi ba\u015F\u0131 g\xFCnde ~84 kcal; akar salg\u0131nlar\u0131ndan etkilendi."
        },
        pancar: {
          ad: "Pancar",
          lat: "Beta vulgaris",
          biyom: "tarim",
          pl: "pancar",
          rol: "K\xF6k\xFC ve yapra\u011F\u0131 yenir; serin havay\u0131 ve d\xFC\u015F\xFCk \u0131\u015F\u0131\u011F\u0131 en iyi kald\u0131ran \xFCr\xFCn.",
          gercek: "K\u0131\u015F aylar\u0131nda g\xFCvenilir \xFCr\xFCn oldu; k\xF6k ve yaprak birlikte ki\u015Fi ba\u015F\u0131 g\xFCnde ~72 kcal."
        },
        mercan: {
          ad: "Ta\u015F mercanlar",
          lat: "Scleractinia",
          biyom: "okyanus",
          hayvanVeri: "mercan",
          rol: "Resifin iskeleti; suyun pH'\u0131na ve s\u0131cakl\u0131\u011F\u0131na en duyarl\u0131 canl\u0131.",
          gercek: "Mercanlar d\xFC\u015Fen pH ve k\u0131\u015F \u0131\u015F\u0131\u011F\u0131yla zorland\u0131; ekip suya karbonat ekleyerek pH'\u0131 korumaya \xE7al\u0131\u015Ft\u0131."
        },
        alg: {
          ad: "Resif alg hal\u0131s\u0131",
          lat: "Kar\u0131\u015F\u0131k turf algleri",
          biyom: "okyanus",
          pl: "alg",
          rol: 'Suyu temizleyen "alg y\u0131kay\u0131c\u0131lar": nitrat ve fosfat\u0131 emer, hasat edilir.',
          gercek: "Okyanusun suyu alg y\u0131kay\u0131c\u0131 tablalarla temizlendi; algler d\xFCzenli kaz\u0131n\u0131p kompostland\u0131."
        }
      }, BIYOM_KART = {
        okyanus: { rol: "Kubbenin en b\xFCy\xFCk su k\xFCtlesi: \u0131s\u0131y\u0131 tamponlar, CO\u2082'nin bir k\u0131sm\u0131n\u0131 \xE7\xF6zer.", gercek: "Dalga makinesi, mercan resifi ve kumsal vard\u0131; havadaki CO\u2082 y\xFCkseldik\xE7e su asitle\u015Fti, ekip karbonat ekledi." },
        bataklik: { rol: "Tatl\u0131 sudan tuzlu suya ge\xE7i\u015F; suyu s\xFCzer, tortuyu tutar.", gercek: "Mangrov batakl\u0131\u011F\u0131 ger\xE7ek bir k\u0131y\u0131 batakl\u0131\u011F\u0131ndan getirilen bloklarla kuruldu." },
        savan: { rol: "Otlarla kapl\u0131 a\xE7\u0131k alan; g\xFC\xE7l\xFC \u0131\u015F\u0131kta C4 fotosentezi.", gercek: "Savan\u0131n kenar\u0131nda ormana bakan bir u\xE7urum ve dere vard\u0131." },
        col: { rol: "Sisli k\u0131y\u0131 \xE7\xF6l\xFC \xF6rne\u011Fi; kurak\xE7\u0131l bitkiler.", gercek: "Kubbe havas\u0131 nemli oldu\u011Fundan \xE7\xF6l beklenmedik bi\xE7imde ye\u015Ferdi." },
        orman: { rol: "Kubbenin ortas\u0131ndaki tepe: en b\xFCy\xFCk biyok\xFCtle ve en y\xFCksek a\u011Fa\xE7lar.", gercek: "Orman\u0131n tepesinde bir \u015Felale ve bulut orman\u0131 k\xF6\u015Fesi vard\u0131." },
        tarim: { rol: "Ekibin t\xFCm yiyece\u011Fi buradan: terasl\u0131 tarlalar, hayvan b\xF6lmeleri.", gercek: "\u0130ki y\u0131lda ki\u015Fi ba\u015F\u0131 g\xFCnde ortalama ~1.820 kcal \xFCretildi; ekip zay\u0131flad\u0131 ama sa\u011Fl\u0131kl\u0131 kald\u0131." },
        yasam: { rol: "Ekibin evi: odalar, mutfak, laboratuvar, k\xFCt\xFCphane.", gercek: "Ekip burada ya\u015Fad\u0131, yemek yapt\u0131 ve g\xFCnl\xFCk \xF6l\xE7\xFCmlerini kaydetti." }
      }, EN_BIYOM = { orman: "Rainforest", okyanus: "Ocean and coral reef", bataklik: "Mangrove marsh", savan: "Savanna", col: "Fog desert", tarim: "Farm area", yasam: "Habitat" }, EN_TUR = {
        leucaena: ["Leucaena tree", 'Fast-growing "nurse" tree: shades the young forest and fixes nitrogen from the air through its roots.', "Planted to close the canopy quickly in the forest's first years; it became one of the dome's largest biomass stores."],
        ceiba: ["Kapok tree", "A candidate for the forest's tallest tree; gives the layers below a humid, shady microclimate.", "One of the trees chosen for the forest canopy; because ceiling height was limited, the height of tall trees was monitored constantly."],
        cecropia: ["Cecropia", "The pioneer tree that fills light gaps first; binds carbon fast with its large leaves.", "It grew faster than expected; in the windless dome its trunk stayed weak (without wind, trees don't build sturdy tissue)."],
        muz: ["Banana", "One of the fastest CO\u2082 absorbers thanks to its giant leaves; the crew's most important fruit.", "~2,170 kg of bananas were harvested over two years; ~220 kcal per person per day, the second source after sweet potato."],
        papaya: ["Papaya", "A fast tree that fruits all year; its flowers depend on insect pollination.", "When the pollinators disappeared, the crew hand-pollinated papaya and squash flowers with brushes."],
        sabahsefasi: ["Morning glory", "Fast vine: binds CO\u2082 quickly but climbs and shades the trees.", "It became the dome's nuisance; it smothered the forest and the savanna, and the crew spent weeks pruning vines."],
        pachira: ["Guiana chestnut", "Riverbank tree; tolerates wet soil and bridges forest and marsh.", "The sources don't confirm this species on the dome's forest list; in the scene it represents wet-forest trees."],
        egrelti: ["Fern", "Shade-loving plant of the forest floor; holds moisture and covers the soil.", "Shade-loving plants were planted on the forest floor; the sources don't list individual species at this level of detail."],
        kahve: ["Coffee", "A shrub that grows in shade; the crew's small but beloved treat.", "Coffee grew in the dome; there was little of it, but it was a morale boost for the crew."],
        savanotu: ["Savanna grass", "C4 grass: efficient in heat and strong light; dries out in drought, greens up fast when moist.", "The savanna grasses thrived, but vines smothered the savanna too; the crew cleared it often."],
        akasya: ["Acacia", "The savanna's scattered tree; fixes nitrogen from the air through bacteria in its roots.", "The trees in the scene represent savanna trees; the sources don't give the dome's species list at this level of detail."],
        mangrov: ["Red mangrove", "Holds the mud with its prop roots and filters the transition between salt and fresh water.", "The marsh was built with soil and plants brought from a coastal marsh; the mangroves took hold."],
        susumbulu: ["Water hyacinth", "Floating plant: filters water, takes up excess nitrogen and phosphorus; multiplies very fast.", "Used in the wastewater-treatment marsh to clean the water; the surplus was harvested and fed to the animals."],
        kaktus: ["Cactus and agave", "CAM plants: open their stomata at night and save water by day; they bind CO\u2082 at night.", "The desert stayed wetter than expected (fog and condensation); some of the dry-adapted plants rotted and grasses spread in their place."],
        buzbitkisi: ["Ice plant", "Stores water and salt in crystal-like cells on its leaves; switches to CAM in drought.", "The fog desert was modelled on coastal deserts; the sources don't confirm this species in the dome."],
        tatlipatates: ["Sweet potato", "The dome's number-one calorie source; its leaves are edible too. The crop most sensitive to broad mites.", "~2,765 kg over two years; ~494 kcal per person per day. The crew ate so much that some of them turned slightly orange (beta-carotene)."],
        bugday: ["Wheat", "Bread and grain; its yield drops sharply in low winter light.", "Winter light wasn't enough and yields stayed low; threshing by hand took a lot of labour."],
        pirinc: ["Rice", "Grows in a flooded field, together with Azolla and fish.", "Water fern (Azolla) and tilapia were raised together in the rice paddies."],
        lablab: ["Lablab bean", "Fixes nitrogen into the soil; the crew's plant protein. Its leaves feed the goats.", "~84 kcal per person per day; it was hit by mite outbreaks."],
        pancar: ["Beet", "Root and leaves are both eaten; the crop that best tolerates cool weather and low light.", "It was a reliable winter crop; root and leaves together gave ~72 kcal per person per day."],
        mercan: ["Stony corals", "The skeleton of the reef; the organism most sensitive to water pH and temperature.", "The corals struggled with falling pH and winter light; the crew tried to protect the pH by adding carbonate to the water."],
        alg: ["Reef algal turf", 'The water-cleaning "algal scrubbers": they absorb nitrate and phosphate and are harvested.', "The ocean water was cleaned with algal-scrubber trays; the algae were scraped off regularly and composted."]
      }, EN_LAT = { pachira: null, egrelti: "Pteridophyta (representative)", savanotu: "Hyparrhenia rufa (representative)", akasya: "Acacia spp. (representative)", kaktus: "Opuntia / Agave (representative)", alg: "Mixed turf algae" }, EN_BIYOM_KART = {
        okyanus: ["The dome's largest body of water: buffers heat and dissolves part of the CO\u2082.", "There was a wave machine, a coral reef and a beach; as CO\u2082 in the air rose the water acidified, and the crew added carbonate."],
        bataklik: ["The transition from fresh to salt water; filters water and traps sediment.", "The mangrove marsh was built from blocks brought from a real coastal marsh."],
        savan: ["Open grassland; C4 photosynthesis in strong light.", "At the savanna's edge there was a cliff and a stream facing the forest."],
        col: ["An example of a foggy coastal desert; dry-adapted plants.", "Because the dome air was humid, the desert unexpectedly turned green."],
        orman: ["The hill in the middle of the dome: the largest biomass and the tallest trees.", "At the top of the forest there was a waterfall and a cloud-forest corner."],
        tarim: ["All the crew's food comes from here: terraced fields and animal pens.", "Over two years an average of ~1,820 kcal per person per day was produced; the crew lost weight but stayed healthy."],
        yasam: ["The crew's home: rooms, kitchen, laboratory, library.", "The crew lived, cooked and recorded their daily measurements here."]
      }, EN_SAHA = {
        orman: "Thanks for exploring the forest. A secret: the thick leaf litter on the soil is one of the dome's biggest CO\u2082 sources. Loving the forest means watching its soil too.",
        okyanus: "The corals taught me to read the water. Once pH drops below 7.9, building a limestone skeleton gets hard. Every ppm of CO\u2082 in the air ends up in my water eventually.",
        bataklik: "There's no oxygen in the marsh mud; the mangroves breathe by reaching their roots into the air. It's a small area, but it cleans our water.",
        savan: "The savanna grasses are our most light-efficient plants (C4). But the vines are choking them; pruning is the only way to keep the savanna alive.",
        col: `We couldn't keep the desert dry: the dome's humidity reaches here too. Maybe in a closed world a "desert" is only a dream.`,
        tarim: "Every field has a story. Sweet potato feeds us, the mite eats it, and I stand in between. Someone who knows the fields understands the dome's table too.",
        yasam: "This is our home. But the real home is everything inside the glass."
      }, SAHA_NOTU = {
        orman: ["Ece", "Orman\u0131 gezdi\u011Fin i\xE7in te\u015Fekk\xFCrler. Bir s\u0131r: topra\u011F\u0131n \xFCst\xFCndeki kal\u0131n yaprak \xE7\xF6p\xFC kubbenin en b\xFCy\xFCk CO\u2082 kaynaklar\u0131ndan biri. Orman\u0131 sevmek, topra\u011F\u0131n\u0131 da izlemek demek."],
        okyanus: ["Deniz", "Mercanlar bana suyu okumay\u0131 \xF6\u011Fretti. pH 7,9'un alt\u0131na inince kire\xE7 iskelet yapmak zorla\u015F\u0131r. Havadaki her ppm CO\u2082 sonunda benim suyuma geliyor."],
        bataklik: ["Deniz", "Batakl\u0131\u011F\u0131n \xE7amurunda oksijen yok; mangrovlar k\xF6klerini havaya uzatarak nefes al\u0131yor. K\xFC\xE7\xFCk bir alan ama suyumuzu o temizliyor."],
        savan: ["Ece", "Savan otlar\u0131 \u0131\u015F\u0131\u011F\u0131 en verimli kullanan bitkilerimiz (C4). Ama sarma\u015F\u0131klar onlar\u0131 bo\u011Fuyor; budamak savan\u0131 ya\u015Fatman\u0131n tek yolu."],
        col: ["Ece", '\xC7\xF6l\xFC kurutamad\u0131k: kubbenin nemi buraya da geliyor. Belki de bir kapal\u0131 d\xFCnyada "\xE7\xF6l" ancak bir hayal.'],
        tarim: ["Ada", "Her tarlan\u0131n bir hik\xE2yesi var. Tatl\u0131 patates bizi doyuruyor, akar onu yiyor; ben de arada duruyorum. Tarlalar\u0131 tan\u0131yan biri, kubbenin sofras\u0131n\u0131 da anlar."],
        yasam: ["Hakan", "Buras\u0131 evimiz. Ama as\u0131l ev, cam\u0131n i\xE7indeki her \u015Fey."]
      };
      if (!TR) {
        for (let b in EN_BIYOM) BIYOMLAR[b].ad = EN_BIYOM[b];
        for (let k in EN_TUR) {
          let [ad, rol, gercek] = EN_TUR[k];
          Object.assign(TURLER[k], { ad, rol, gercek }), EN_LAT[k] && (TURLER[k].lat = EN_LAT[k]);
        }
        for (let b in EN_BIYOM_KART) {
          let [rol, gercek] = EN_BIYOM_KART[b];
          Object.assign(BIYOM_KART[b], { rol, gercek });
        }
        for (let b in EN_SAHA) SAHA_NOTU[b][1] = EN_SAHA[b];
      }
    }
  });

  // src/kartlar-sayfa.js
  var require_kartlar_sayfa = __commonJS({
    "src/kartlar-sayfa.js"() {
      init_uzman_kartlar();
      init_nufus();
      init_kesif();
      init_dil();
      sayfayiCevir();
      var BAYRAK = TR ? { B: "kubbe kayd\u0131", \u00D6: "ba\u015Fka deneyde \xF6l\xE7\xFCm", L: "literat\xFCr", T: "temsil\xEE", \u00C7: "bizim \xE7\u0131kar\u0131m\u0131m\u0131z" } : { D: "dome record", M: "measured in another experiment", L: "literature", R: "representative", I: "our inference" }, SINIF = { D: "B", M: "\xD6", R: "T", I: "\xC7" }, kacis = (s) => String(s ?? "").replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]), BAYRAK_RE = TR ? /\((B|Ö|L|T|Ç)(, [^)]*)?\)/g : /\((D|M|L|R|I)(, [^)]*)?\)/g, bayrakla = (s) => kacis(s).replace(BAYRAK_RE, (m, b) => `<abbr title="${BAYRAK[b]}" class="b b${SINIF[b] || b}">${m.slice(1, -1)}</abbr>`), satir = (k, v) => v ? `<tr><th>${k}</th><td>${bayrakla(v)}</td></tr>` : "", liste = (a) => a?.length ? a.map(kacis).join(" \xB7 ") : "";
      function bitkiKart(id, b) {
        let t2 = TURLER[id] || {}, biy = BIYOMLAR[b.biyom];
        return `<article class="kart" id="${id}" data-tur="bitki" data-biyom="${b.biyom}" data-ara="${kacis((b.ad + " " + b.lat + " " + b.aile).toLowerCase())}">
  <header><span class="rozet" style="background:${biy?.renk}">${biy?.ad || ""}</span>${b.temsili ? `<span class="rozet temsili" title="${t("T\xFCr\xFCn kubbede bulundu\u011Fu kaynaklarda do\u011Frulanmad\u0131", "The sources do not confirm this species was in the dome")}">${t("temsil\xEE", "representative")}</span>` : ""}
  <h3>${kacis(b.ad)}</h3><i>${kacis(b.lat)}</i></header>
  <table>${satir(t("Aile", "Family"), b.aile)}${satir(t("K\xF6ken", "Origin"), b.koken)}${satir(t("Ya\u015Fam formu", "Growth form"), b.form)}${satir(t("Fotosentez", "Photosynthesis"), b.foto)}${satir(t("Boy", "Size"), b.boy)}${satir(t("B\xFCy\xFCme d\xF6ng\xFCs\xFC", "Growth cycle"), b.dongu)}${satir(t("I\u015F\u0131k", "Light"), b.isik)}${satir(t("Verim", "Yield"), b.verim)}</table>
  <p><b>${t("Botanik", "Botany")}:</b> ${bayrakla(b.botanik)}</p>
  <p><b>${t("Kubbede", "In the dome")}:</b> ${bayrakla(b.kubbe)}${t2.gercek && !b.kubbe.includes(t2.gercek.slice(0, 20)) ? " " + bayrakla(t2.gercek) : ""}</p>
  <p class="iliski"><b>${t("Ba\u011Fl\u0131 oldu\u011Fu", "Depends on")}:</b> ${liste(b.bagli)}<br><b>${t("Etkiledi\u011Fi", "Affects")}:</b> ${liste(b.etkiler)}</p>
  <p class="risk"><b>${t("Risk", "Risk")}:</b> ${bayrakla(b.risk)}</p></article>`;
      }
      function hayvanKart(h, u) {
        return `<article class="kart" id="${h.id}" data-tur="hayvan" data-biyom="" data-ara="${kacis((h.ad + " " + h.lat + " " + (u?.tak || "")).toLowerCase())}">
  <header><span class="rozet hay">${kacis(h.grupAd || h.grup || "")}</span>${h.temsili ? `<span class="rozet temsili" title="${kacis(typeof h.temsili == "string" ? h.temsili : t("T\xFCr ad\u0131 kaynaklarda yok", "No species name in the sources"))}">${t("temsil\xEE", "representative")}</span>` : ""}${h.salinan ? `<span class="rozet">${t("sonradan sal\u0131nd\u0131", "released later")}</span>` : ""}
  <h3>${h.ic || ""} ${kacis(h.ad)}</h3><i>${kacis(h.lat)}</i></header>
  <table>${satir(t("S\u0131n\u0131fland\u0131rma", "Classification"), u?.tak)}${satir(t("Ya\u015Fad\u0131\u011F\u0131 yer", "Habitat"), h.biyomAd || h.biyom)}${satir(t("Beslenme", "Diet"), u?.yer)}${satir(t("Kubbede onu yiyen", "Eaten in the dome by"), u?.yenir)}${satir(t("\xD6m\xFCr", "Lifespan"), h.omur)}${(h.vals || []).map(([k, v]) => satir(k, v)).join("")}</table>
  ${h.rol ? `<p><b>${t("Kubbedeki rol\xFC", "Role in the dome")}:</b> ${kacis(h.rol)}</p>` : ""}
  ${u?.uzman ? `<p><b>${t("Biyolog notu", "Biologist's note")}:</b> ${bayrakla(u.uzman)}</p>` : ""}
  ${h.gercek ? `<p><b>${t("Ger\xE7ek deneyde", "In the real experiment")}:</b> ${bayrakla(h.gercek)}</p>` : ""}
  ${u?.etk ? `<p class="iliski"><b>${t("Etkiledi\u011Fi", "Affects")}:</b> ${liste(u.etk)}</p>` : ""}
  ${h.belirsiz?.length ? `<p class="risk"><b>${t("Belirsizlik", "Uncertainty")}:</b> ${h.belirsiz.map(kacis).join(" ")}</p>` : ""}
  ${h.kaynak?.length ? `<p class="kaynak"><b>${t("Kaynak", "Sources")}:</b> ${h.kaynak.map(kacis).join("; ")}</p>` : ""}</article>`;
      }
      var bitkiler = Object.entries(BITKI_UZMAN), hayvanlar = HAYVAN_TURLERI.map((h) => [h, HAYVAN_UZMAN[h.id]]), ekler = Object.entries(EK_CANLILAR).map(([id, e]) => [{ id, ...e }, { tak: e.tak, yer: e.yer, uzman: e.uzman }]);
      document.getElementById("sayac").textContent = t(`${bitkiler.length} bitki \xB7 ${hayvanlar.length + ekler.length} hayvan ve di\u011Fer canl\u0131`, `${bitkiler.length} plants \xB7 ${hayvanlar.length + ekler.length} animals and other organisms`);
      document.getElementById("bitkiler").innerHTML = bitkiler.map(([id, b]) => bitkiKart(id, b)).join("");
      document.getElementById("hayvanlar").innerHTML = [...hayvanlar, ...ekler].map(([h, u]) => hayvanKart(h, u)).join("");
      document.getElementById("biyomSec").innerHTML = `<option value="">${t("T\xFCm biyomlar", "All biomes")}</option>` + Object.entries(BIYOMLAR).filter(([k]) => k !== "yasam").map(([k, b]) => `<option value="${k}">${b.ad}</option>`).join("");
      var suz = () => {
        let q = document.getElementById("ara").value.trim().toLowerCase(), b = document.getElementById("biyomSec").value;
        document.querySelectorAll(".kart").forEach((k) => {
          k.hidden = q && !k.dataset.ara.includes(q) || b && k.dataset.tur === "bitki" && k.dataset.biyom !== b || b && k.dataset.tur === "hayvan";
        });
      };
      document.getElementById("ara").oninput = suz;
      document.getElementById("biyomSec").onchange = suz;
      location.hash && document.querySelector(location.hash)?.scrollIntoView();
    }
  });
  require_kartlar_sayfa();
})();
