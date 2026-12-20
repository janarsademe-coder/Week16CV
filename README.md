# Week16CV

Week8CV edasiarendus. CV andmed loetakse JSON-failist Node.js-i serveris ja kuvatakse EJS-malliga.

## Projekti ülesehitus

- `data/person.json` – CV andmed (sh eesnimi, perekonnanimi ja vanus).
- `views/index.ejs` – HTML-kujundus ja EJS-i abil kuvatavad andmed.
- `public/css/style.css` – CV välimus.
- `public/images/` – initsiaalid ja karusselli pildid.
- `public/karussell.js` – varasema pildikarusselli JavaScript.
- `server.js` – Expressi server, JSON-faili lugemine ja EJS-malli renderdamine.
- `package.json` ja `package-lock.json` – projekti sõltuvused.

## Seos varasemate töödega

1. Week8CV: HTML ja CSS ning CV jaotised.
2. 12. nädal: pildikarussell ja JavaScript.
3. 13. nädal: CV andmed failis person.json. Varasem brauseripoolne andmete laadimine on asendatud serveripoolse lugemisega.
4. 15. nädala näidis: Express, fs.readFile, JSON.parse, data-, public- ja views-kaustad ning EJS.
5. Week16CV: samad CV andmed ning kujundus, nüüd EJS-mallina serveris. Kõik CV tekstilised isikuandmed tulevad JSON-failist.

Varasem töö: https://github.com/janarsademe-coder/Week8CV  
Kursuse näidis: https://github.com/rke129kevad25/week15/tree/master

## Käivitamine arvutis

Vaja on Node.js-i. Ava terminal projekti kaustas ja käivita:

```bash
npm ci
npm start
```

Ava brauseris http://localhost:3000. PowerShellis võib vajadusel kasutada käske `npm.cmd ci` ja `npm.cmd start`.

## Avaldamine Renderis

1. Laadi projekti failid GitHubi repositooriumi Week16CV juurkausta. Ära laadi üles node_modules kausta.
2. Loo Renderis Web Service ja vali Week16CV GitHubi repositoorium.
3. Kasuta Node'i ning järgmisi käske:
   - Build Command: `npm ci`
   - Start Command: `npm start`
4. Pärast avaldamist kontrolli, et veebileht avaneb ja karussell töötab.
5. Esita GitHubi repositooriumi link ja Renderi veebilehe link.

E-post ja telefon on varasemast CV-st pärit näidisandmed.

## Piltide allikad

- Initsiaalid JS – varasem Week8CV projekt.
- Hammasrattad – Isis França, Unsplash: https://unsplash.com/photos/hsPFuudRg5I
- Metallitöötlus – aluminum Zheng ji, Unsplash: https://unsplash.com/photos/sxtClAGwRck
