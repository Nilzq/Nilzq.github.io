# Portfolio Niels Van Damme

Statische website (HTML + CSS), na te bouwen op GitHub Pages zonder kosten.

## Structuur

```
index.html                  Projectenoverzicht
<project>/index.html        Eén map per project
assets/style.css            Alle opmaak (kleuren bovenaan)
assets/lightbox.js          Foto's groot bekijken
images/                     Alle foto's (uit portfolio-images.zip)
```

## Online zetten

1. Pak `portfolio-images.zip` uit in deze map, zodat de foto's in `images/` staan.
2. Maak op GitHub een nieuwe repository, bv. `portfolio` (of `<gebruikersnaam>.github.io` voor een kortere URL).
3. Upload alle bestanden (Add file > Upload files, of via git).
4. Settings > Pages > Source: "Deploy from a branch", branch `main`, map `/ (root)`.
5. Na een minuutje staat de site op `https://<gebruikersnaam>.github.io/portfolio/`.

## Een project toevoegen

Kopieer een projectmap (bv. `anemometer/`), pas titel, tekst en foto's aan, en voeg in `index.html`
een extra `<a class="card">` toe. In een fotorij bepalen `width` en `height` van elke foto de verhouding,
zodat alle foto's in een rij even hoog worden.
