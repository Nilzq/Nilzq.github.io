# Portfolio Niels Van Damme

Statische website (HTML + CSS), na te bouwen op GitHub Pages zonder kosten.

## Structuur

```
index.html                  Projectenoverzicht
contact/index.html          Contactformulier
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

## Nog te doen

- **Contactformulier:** GitHub Pages kan zelf geen formulieren verwerken. Maak een gratis formulier op
  https://formspree.io en vervang `JOUW_FORM_ID` in `contact/index.html`.
- **Video's:** de drie video's (pannenkoekmachine, Jenga robot, brandblusrobot) worden nog ingeladen
  via de speler van Adobe. Die kan verdwijnen als je Adobe Portfolio opzegt. Zet ze op YouTube en
  vervang de `src` van de `<iframe>` door `https://www.youtube.com/embed/<video-id>`.

## Een project toevoegen

Kopieer een projectmap (bv. `anemometer/`), pas titel, tekst en foto's aan, en voeg in `index.html`
een extra `<a class="card">` toe. In een fotorij bepalen `width` en `height` van elke foto de verhouding,
zodat alle foto's in een rij even hoog worden.
