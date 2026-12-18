# Géplista és fordítások

A gépek listájában a név, kategória, teherbírás és gémhossz jelenik meg. A lista nem foglal helyet képeknek.

## Szövegek szerkesztése

A `texts.json` fájlban három rész található. A `hu` magyar, az `en` angol, a `de` német szövegeket tartalmaz.

Például a `heroTitle` értékét mindhárom részben átírhatod. Az idézőjeleket, kulcsneveket és vesszőket hagyd meg. A gépnevek és műszaki adatok a `data.js` fájlban szerkeszthetők.

Nincs automatikus fordítás. A szövegek mentése után a weboldal újratöltésekor a megadott fordítások jelennek meg.

A `texts.json` fájlt a webkiszolgáló szolgálja ki. A helyi HTML-fájl dupla kattintásos megnyitásakor a böngésző a beépített alapfordításokat használhatja.

## Frissítés

Töltsd fel az `index.html`, `app.js`, `style.css`, `base-words.js` és `texts.json` fájlokat a weboldal mappájába. Ha már átírtad a szövegeket, előbb mentsd el őket, és vezesd át az új `texts.json` három nyelvi részébe.
