# Babati Daru – összerakási útmutató

## Mi van a csomagban?

- `index.html` – az oldal felépítése, a kezdőlap, a géppark és a munkafelvétel.
- `style.css` – színek, elrendezés és telefonos megjelenés.
- `app.js` – nyelvváltás, navigáció, keresés és szűrés.
- `texts.json` – szerkeszthető magyar, angol és német szövegek.
- `base-words.js` – tartalék szövegek.
- `data.js` – a gépek neve, kategóriája, adatai és dokumentumhivatkozásai.
- `crane.svg` – a kezdőlap darurajza.
- `logo.svg` és `logo-dark.svg` – a logó két színváltozata.
- `documents/` – a gépek eredeti oldaláról átvett PDF-ek.
- `images/` – az eredeti oldalon elérhető két kép.

## Megnyitás a számítógépen

1. Csomagolja ki a teljes ZIP-et egy mappába.
2. Az `index.html` fájlra kattintson duplán.
3. A böngészőben próbálja ki a nyelvválasztót, a géppark szűrőjét és a munkafelvételt.

Az összes fájl és mappa maradjon egymás mellett a csomagban látható elrendezésben. A megnyitáshoz nem kell külön programot telepíteni.

## A kód kimásolása és szerkesztése

1. Hozzon létre egy `babatidaru` nevű mappát.
2. A Jegyzettömbben vagy a Visual Studio Code-ban hozza létre a felsorolt fájlokat a megadott nevekkel és kiterjesztésekkel.
3. Nyissa meg a csomag megfelelő fájlját, másolja ki a teljes tartalmát, majd illessze be az azonos nevű új fájlba.
4. Mentse a fájlokat UTF-8 kódolással. A Jegyzettömbben a fájltípus legyen „Minden fájl”, hogy ne kerüljön a név végére `.txt`.
5. Másolja mellé a `documents` és `images` mappát is. Nyissa meg az `index.html` fájlt.

A gépállományt a `data.js` fájlban szerkesztheti. Egy gépnél a `category` értéke a következők egyike lehet: `mobile`, `crawler`, `telehandler`, `trailer`, `truck`. A `capacity` tonnában, a `reach` méterben szerepel. Hiányzó adatnál üres szöveget használjon. A dokumentum és kép útvonala a mappához képest értendő.

A magyar, angol és német szövegeket a `texts.json` fájlban szerkesztheti. Részletek a `README_SZOVEGEK.md` útmutatóban.

## Feltöltés a tárhelyre

1. Kérjen mentést a jelenlegi weboldalról, és ellenőrizze, hogy van hozzáférése a tárhelyhez.
2. A tárhely fájlkezelőjében először hozzon létre egy külön `teszt` mappát a webes gyökérben (gyakran `public_html` vagy `www`).
3. Töltse fel a csomag teljes tartalmát a `teszt` mappába, az alkönyvtárakkal együtt.
4. Nyissa meg a saját domainjén a `/teszt/` címet. Ellenőrizze mindhárom nyelvet, a PDF-eket és a telefonszámot.
5. Ha megfelel, a tárhely kezelőjével egyeztetve helyezze át a fájlokat a webes gyökérbe, és állítsa be az `index.html` kezdőfájlt. Ha már van `index.php`, annak kezelését a tárhely beállításai határozzák meg. A régi oldal fájljait őrizze meg a mentésben.

## Működés és korlátok

Az oldal adatbázis nélkül működik. A nyelvválasztást a böngésző helyben megjegyzi, ha a tárolás engedélyezett. A munkafelvétel telefonos hívással történik.

A gépadatok és a telefonszám a babatidaru.hu nyilvános oldaláról származnak. A darurajz szemléltető ábra. Élesítés előtt ellenőrizze a gépadatokat és a kapcsolatfelvételi adatokat.
