# NLM spill: spill og felles highscore

Nettsiden: https://nlmspill.github.io/

Statiske sider for GitHub Pages, med en gratis Supabase-database for brukere og highscore. Databaseskjemaet har også tabeller for NLM Betting fra originalsiden; de er ikke i bruk her. Ingen ekte penger.

```
index.html           Forsiden med alle spillene og topplister
spill/               Spillene (aage-samulesen, hans-nielsen-hauge, martin-luther
                     (felles kode i sambanditt/), fjordkamp, sjoorret, nlm-street-fighter,
                     sangboken-hero, augustin, mot-honan, bekkarfjord-experience,
                     nlm-quiz)
nlm/bar.js           Liten NLM-lapp i hjørnet av hvert spill
nlm/config.js        Supabase-adresse og offentlig nøkkel (fylles inn)
nlm/nlm.js           Felles innlogging og highscore for alle spill
scoreboard/index.html  Highscore for alle spill
nlm/spill.js         Felles liste over spillene (plakater, navn på highscore-lister)
supabase/*.sql       Databasen. Kjøres i Supabase i rekkefølgen under «Oppsett».
```

## Oppsett (én gang)

1. Lag et gratis prosjekt på supabase.com.
2. SQL Editor → New query → lim inn hele `supabase/schema.sql` → Run. Gjør det samme med
   `besok.sql`, `flervalg.sql`, `flerspiller.sql`, `fremgang.sql` og `optimalisering.sql`, i den rekkefølgen.
3. Project Settings → API: kopier Project URL og anon/publishable key inn i `nlm/config.js`.
   Bruk aldri service_role- eller secret-nøkkelen på nettsiden.
4. Den første som lager bruker blir jury (admin). Juryen kan gjøre andre til jury.

## Skru på nettsiden

Settings → Pages → Source: Deploy from a branch → Branch: `main`, mappe `/ (root)` → Save.

## Bruke innloggingen i et spill

```html
<div id="konto"></div>
<script src="../../nlm/config.js"></script>
<script src="../../nlm/nlm.js"></script>
<script src="../../nlm/bar.js"></script>
<script>
  NLM.loginBox(document.getElementById('konto'));   // logg inn / ny bruker
  // når spillet er ferdig:
  if (NLM.user()) NLM.submitScore('snake', score);  // spillnavn: små bokstaver, tall og bindestrek
  // vise topp 10:
  NLM.highscores('snake', 10).then(list => console.log(list));
</script>
```

Highscore viser høyeste poeng først. Brukerne er felles for alle spillene som laster `nlm.js`.

## Sikkerhet

- Passord lagres kryptert (bcrypt) i et skjema nettsiden ikke kan lese.
- Nettsiden kan bare lese tabellene. All skriving går gjennom funksjoner som sjekker innlogging,
  saldo og jury-rettigheter i databasen.
- Highscore sendes fra spillet i nettleseren, så en som kan litt koding kan jukse med sin egen highscore.
  For et vennespill er det greit.
