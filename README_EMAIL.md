# Munkafelvételi e-mailek

Az űrlap az `ekeso04@gmail.com` címre küldi a kérelmeket. A cím a `mail-config.php` fájlban módosítható.

## Feltöltés

Az alábbi fájlokat töltsd fel ugyanabba a `babatidaru` mappába.

- `index.html`
- `app.js`
- `style.css`
- `texts.json`
- `base-words.js`
- `send-request.php`
- `mail-config.php`

A tárhelynek futtatnia kell a PHP-t, és támogatnia kell a PHP `mail()` levélküldését. A `mail-config.php` fájlban a `sender` mezőbe a tárhely által megadott feladói cím írható. Üresen a tárhely alapértelmezett feladója érvényesül.

## Kipróbálás

Nyisd meg a tárhelyen a Munkafelvétel oldalt, töltsd ki az űrlapot, majd küldj próbakérelmet. Nézd meg a Gmail beérkezett és spam mappáját is.

Ha a küldés sikertelen, vagy a levél nem érkezik meg, kérdezd meg a tárhely üzemeltetőjét, hogy működik-e a PHP levélküldése, és milyen feladói címet kell használni. Ha a tárhely nem biztosít levélküldést, külön levelezési szolgáltatás beállítása szükséges.

A sikeres visszajelzés azt jelenti, hogy a tárhely átvette a levelet küldésre. A tényleges kézbesítést próbaküldéssel ellenőrizd.
