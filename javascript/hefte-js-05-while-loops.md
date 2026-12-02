# JavaScript 4: While-løkker – elevhefte

2. desember 2026

## Eksempel 1: Doblingen

Lag filen `dobling.html`. Skriv `!` og trykk Tab, og skriv dette inni `<body>`:

```html
  <script>
    let tall = 1;

    while (tall < 1000) {
      document.write(tall + "<br>");
      tall = tall * 2;
    }

    document.write("Over tusen!");
  </script>
```

Lagre og kjør. Tallet dobler seg helt til det passerer tusen.

### De fire delene

En `while`-løkke har alltid disse fire delene, og alle fire må være på plass:

| Del | I koden | Hva den gjør |
| --- | --- | --- |
| Startverdi | `let tall = 1;` | Verdien løkka begynner med. Står **før** løkka. |
| Vilkåret | `while (tall < 1000)` | Et logisk uttrykk fra hefte 2. Så lenge det er `true`, gjentas blokka. |
| Blokka | `{ ... }` | Linjene som skal gjentas |
| Endringen | `tall = tall * 2;` | Flytter `tall` nærmere at vilkåret blir `false` |

Les vilkåret høyt som en setning: **«så lenge tall er mindre enn 1000, gjenta blokka».** Det er nøyaktig det `while` betyr.

### Slik kjører løkka

Tabellen viser hva som skjer, runde for runde:

| Runde | `tall` før runden | Er `tall < 1000`? | Skrives ut | `tall` etter runden |
| --- | --- | --- | --- | --- |
| 1 | 1 | `true` | 1 | 2 |
| 2 | 2 | `true` | 2 | 4 |
| 3 | 4 | `true` | 4 | 8 |
| 4 | 8 | `true` | 8 | 16 |
| ... | ... | ... | ... | ... |
| 10 | 512 | `true` | 512 | 1024 |
| 11 | 1024 | `false` | — | løkka stopper |

Løkka kjører altså ti runder, og `tall` har verdien 1024 når «Over tusen!» skrives ut.

Legg merke til runde 11: vilkåret sjekkes **før** hver runde. Når det er `false`, hopper programmet rett forbi hele blokka og fortsetter på linja under.

### Kortformer

Endringen kan skrives kortere. Du kjenner `++` fra hefte 1.

| Lang form | Kortform |
| --- | --- |
| `tall = tall + 1;` | `tall++;` |
| `tall = tall - 1;` | `tall--;` |
| `tall = tall + 5;` | `tall += 5;` |
| `tall = tall * 2;` | `tall *= 2;` |

Bytt ut endringslinja i koden din med `tall *= 2;`. Kjør, og sjekk at det ble likt.

### Undersøk 1 – når løkka aldri kjører

Endre startverdien til `let tall = 2000;`. Kjør.

Nå skrives bare «Over tusen!» ut. Vilkåret var `false` allerede første gang det ble sjekket, så blokka kjørte aldri. **En løkke kan kjøre null ganger.**

Sett startverdien tilbake til 1.

### Undersøk 2 – den uendelige løkka

Nå skal du med vilje lage den feilen alle gjør minst én gang.

**Lagre filen først.** Slett så linja som endrer `tall`, og kjør.

Siden henger. Den blir hvit eller grå, og nettleseren svarer ikke. Det er fordi `tall` fortsatt er 1, vilkåret er fortsatt `true`, og løkka kommer aldri til å stoppe.

**Slik stopper du den:** Lukk fanen med krysset, eller `CTRL` + `W`. Får du meldingen «Siden svarer ikke», velg **Avslutt side**. Legg så endringslinja inn igjen.

> **Pass på:** Når en side henger, er det nesten alltid en løkke som mangler endringen sin. Før du kjører, sjekk alltid: *endrer noe inni blokka seg, slik at vilkåret en gang blir `false`?*

### Endre løkka

Endre programmet slik at:

a) det stopper ved 100 i stedet for 1000
b) det starter på 3 i stedet for 1
c) tallet tredobles i stedet for å dobles
d) det starter på 1024 og halveres til det er nede i 1
e) det også teller og skriver ut hvor mange runder løkka kjørte

I oppgave d) teller løkka nedover. Da må du snu på to av de fire delene.

<!-- side -->

## Eksempel 2: Lag elementer med JavaScript

Lag filen `elementer.html`.

### Steg 1 – Problemet med `document.write`

Skriv dette inni `<body>`:

```html
  <h1>Lag elementer</h1>
  <button onclick="skriv()">Skriv</button>

  <script>
    function skriv() {
      document.write("Hei!");
    }
  </script>
```

Kjør siden, og trykk på knappen. Hele siden ble borte — både overskriften og knappen.

Når siden er ferdig lastet, betyr `document.write` nemlig **«slett alt som står her, og begynn på nytt»**. Derfor kan vi ikke bruke den sammen med knapper.

### Steg 2 – Lag – Fyll – Heng på

Den voksne måten er å lage elementet selv. Det er tre linjer, og de gjør én ting hver.

Legg til et tomt element i HTML-en, under knappen:

```html
  <div id="utskrift"></div>
```

Bytt så ut innholdet i funksjonen:

```javascript
    function skriv() {
      let linje = document.createElement("p");
      linje.textContent = "Hei, jeg er helt ny!";
      utskrift.appendChild(linje);
    }
```

| Linje | Hva den gjør |
| --- | --- |
| `document.createElement("p")` | **Lag:** lager et helt nytt `<p>`-element. Det finnes bare i minnet — ingenting vises ennå. |
| `linje.textContent = "..."` | **Fyll:** fyller elementet med innhold, akkurat som du har gjort før |
| `utskrift.appendChild(linje)` | **Heng på:** henger elementet inn på siden, nederst i `utskrift` |

Kjør, og trykk på knappen noen ganger. Nå blir overskriften og knappen stående, og du får ett nytt avsnitt for hvert trykk.

### Undersøk

1. Fjern linja med `appendChild`, og kjør. Ingenting vises — elementet ble laget, men aldri hengt inn på siden.
2. Legg linja tilbake, og bytt `"p"` med `"h2"`. Kjør. Prøv også `"li"` og `"button"`.
3. Legg linja `utskrift.textContent = "";` øverst i funksjonen, før de tre andre. Trykk flere ganger, og se hva den gjør.

> **Oppskriften – lær den utenat:** **Lag** elementet med `document.createElement`, **fyll** det med innhold, og **heng det på** med `appendChild`. Tøm beholderen først hvis knappen kan trykkes flere ganger.

<!-- side -->

## Eksempel 3: Temperaturtabellen

Nå setter vi løkka og elementene sammen. Programmet lager en tabell som regner om fra celsius til fahrenheit, fem grader om gangen.

<div class="side-by-side">
<div>

Lag filen `temperatur.html`.

**Slik skal det se ut** ►

</div>
<div>

```text
+--------------------------+
|  Fra [-10] til [ 40 ]    |
|     [Lag tabellen]       |
|    -10 °C = 14 °F        |
|     -5 °C = 23 °F        |
|      0 °C = 32 °F        |
|      5 °C = 41 °F        |
|          ...             |
+--------------------------+
```

</div>
</div>

### Steg 1 – HTML-en

```html
  <h1>Fra celsius til fahrenheit</h1>
  <p>Fra <input type="number" id="inpFra" value="-10">
     til <input type="number" id="inpTil" value="40"></p>
  <button onclick="lagTabell()">Lag tabellen</button>
  <div id="utskrift"></div>
```

Attributtet `value` gjør at feltene har en verdi allerede når siden åpnes. Det sparer deg for mye skriving når du tester.

### Steg 2 – Løkka

```javascript
    function lagTabell() {
      utskrift.textContent = "";
      let grader = Number(inpFra.value);
      let til = Number(inpTil.value);

      while (grader <= til) {
        let fahrenheit = grader * 1.8 + 32;

        let linje = document.createElement("p");
        linje.textContent = `${grader} °C = ${fahrenheit} °F`;
        utskrift.appendChild(linje);

        grader += 5;
      }
    }
```

Legg merke til at `til` **ikke** endrer seg inni løkka. Det er bare `grader` som flytter seg — og det er derfor løkka stopper.

### Steg 3 – Test den

Prøv fra 0 til 20. Prøv fra 0 til 3 — da blir det bare én linje, fordi neste verdi allerede er for høy. Prøv så fra 20 til 10: da kommer det ingen linjer i det hele tatt, akkurat som i Undersøk 1 i eksempel 1.

### Utvidelser til Temperaturtabellen

**★ Egne steg.** Lag et tredje input-felt der brukeren velger hvor mange grader det skal gå mellom hver linje.

**★ Rund av.** Noen omregninger gir mange desimaler. Rund av med `Math.round`.

**★★ Fargelegg.** Gi linjene under 0 °C blå tekst og linjene over 25 °C rød. Hint: `linje.style.color = "blue";`

**★★ Punktliste.** Lag en `<ul>` med `createElement` før løkka, heng `<li>`-elementer inn i den inni løkka, og heng til slutt hele lista inn i `utskrift`.

**★★★ Den farlige utvidelsen.** Hva skjer hvis brukeren skriver `0` i steg-feltet fra den første utvidelsen? Prøv — og sørg så for at programmet aldri henger, uansett hva som skrives inn.

<!-- side -->

## Eksempel 4: Bildegalleriet

Et element trenger ikke å inneholde tekst. Nå lager vi `<img>`-elementer i en løkke, og henter bildene fra nettet.

Lag filen `galleri.html`.

### Steg 1 – HTML og CSS

```html
  <h1>Bildegalleri</h1>
  <p>Hvor mange bilder? <input type="number" id="inpAntall" value="6"></p>
  <button onclick="lagGalleri()">Lag galleri</button>
  <div id="utskrift"></div>
```

Legg denne CSS-en i et `<style>`-element i `<head>`:

```css
    img {
      margin: 6px;
      border-radius: 10px;
    }
```

### Steg 2 – Løkka

```javascript
    function lagGalleri() {
      utskrift.textContent = "";
      let antall = Number(inpAntall.value);
      let nr = 1;

      while (nr <= antall) {
        let bilde = document.createElement("img");
        bilde.src = `https://picsum.photos/seed/${nr}/200`;
        bilde.alt = `Tilfeldig bilde nummer ${nr}`;
        utskrift.appendChild(bilde);

        nr++;
      }
    }
```

Et bilde har ingen tekst inni seg. Derfor fyller vi `src` og `alt` i stedet for `textContent`. Resten av oppskriften er helt lik:

| Linje | Hva den gjør |
| --- | --- |
| `document.createElement("img")` | **Lag:** lager et nytt `<img>`-element |
| `bilde.src = ...` | **Fyll:** setter adressen til bildet |
| `bilde.alt = ...` | **Fyll:** setter den alternative teksten |
| `utskrift.appendChild(bilde)` | **Heng på:** henger bildet inn på siden |

### Om adressen

`https://picsum.photos/seed/fjell/200` gir et tilfeldig bilde på 200 × 200 piksler. Ordet etter `seed/` bestemmer hvilket bilde du får: samme ord gir alltid det samme bildet, og et nytt ord gir et nytt bilde.

Derfor bruker vi `${nr}` som frø. Da får bilde nummer 1, 2 og 3 hvert sitt motiv.

Vil du ha et rektangulært bilde, skriver du to tall: `https://picsum.photos/seed/${nr}/300/200`.

> **Merk:** Bildene hentes fra internett. Er du offline, vises bare den alternative teksten.

### Undersøk

1. Bytt ut `${nr}` med et fast ord, for eksempel `seed/fjell/200`. Hvorfor blir alle bildene like nå?
2. Bytt `/200` med `/300/120`, og se hva som skjer med formen.
3. Fjern `utskrift.textContent = "";` og trykk på knappen tre ganger.

### Utvidelser til Bildegalleriet

**★ Nye bilder hver gang.** Lag et tilfeldig frø med `Math.floor(Math.random() * 1000)` fra hefte 3, slik at du får et helt nytt galleri for hvert trykk.

**★ Egen størrelse.** Lag et input-felt der brukeren velger hvor store bildene skal være.

**★★ Nummerer bildene.** Lag et `<p>` med teksten «Bilde 1», «Bilde 2» og så videre under hvert bilde.

**★★★ Svart-hvitt annenhver.** Legg `?grayscale` til slutt i adressen på annethvert bilde. Hint: du trenger en variabel som husker om forrige bilde var i farger.

## Øvingsoppgaver: les løkka

Les koden, og finn ut hva som blir skrevet ut. **Ikke bruk PC** før du har svart på alle fem. Test etterpå, og se hvor mange du traff.

**1**

```javascript
let n = 2;
while (n < 10) {
  document.write(n + " ");
  n += 3;
}
```

**2**

```javascript
let n = 10;
while (n > 10) {
  document.write(n + " ");
  n--;
}
document.write("Ferdig");
```

**3**

```javascript
let n = 1;
let sum = 0;
while (n <= 4) {
  sum = sum + n;
  n++;
}
document.write(sum);
```

**4**

```javascript
let n = 1;
while (n < 20) {
  n = n * 3;
}
document.write(n);
```

**5**

```javascript
let n = 5;
while (n > 0) {
  document.write(n + " ");
}
```

Nummer 2 og nummer 5 er to motsatte feil man kan gjøre med et vilkår. Snakk med sidemannen om hva som er galt i hver av dem.

<!-- side -->

## Oppgave A: Bildetårnet

Programmet bygger et tårn av bilder som blir større og større. Her er det **størrelsen** som er løkkevariabelen. Lag filen `oppgave-a-bildetarnet.html`.

**Slik skal det se ut**

```text
+--------------------------------------------+
|                Bildetårnet                 |
|                   [Bygg]                   |
|   [bilde 50 px]                            |
|   [  bilde 100 px  ]                       |
|   [    bilde 150 px    ]                   |
|   [      bilde 200 px      ]               |
|              ...                           |
+--------------------------------------------+
```

**Krav – kryss av når du er ferdig**

- [ ] En knapp bygger tårnet.
- [ ] Løkka starter på bredden 50 og øker med 50 for hver runde, til og med 300.
- [ ] Hvert bilde hentes i akkurat den bredden løkka er på nå.
- [ ] Alle bildene viser **samme motiv**, slik at man bare ser størrelsen endre seg.
- [ ] Hvert bilde har en fornuftig `alt`-tekst.
- [ ] Siden har CSS som gjør den pen og lett å lese.

**Hjelp til å komme i gang**

- Startverdien er ikke 1 denne gangen. Tenk over hva de fire delene fra eksempel 1 skal være her.
- Bredden skal inn i selve adressen til bildet.
- Samme motiv hver gang betyr at frøet **ikke** skal endre seg.
- Pass på CSS-en: setter du en fast bredde på `img`, overstyrer den størrelsen du ber om i adressen.

**Ekstra utfordring**

- **★** Snu tårnet: start stort og bli mindre.
- **★** La brukeren velge startbredde og sluttbredde i to input-felt.
- **★★** Skriv bredden i piksler under hvert bilde.
- **★★★** Lag et tårn som dobler bredden i stedet for å øke med 50, som i eksempel 1. Hvor mange bilder blir det da før du passerer 1000?

<!-- side -->

## Oppgave B: Bildeveggen

Nå skal hvert bilde ligge i sitt eget kort, sammen med en bildetekst. Da må du henge elementer inn i **hverandre**, ikke bare inn på siden. Lag filen `oppgave-b-bildeveggen.html`.

**Slik skal det se ut**

```text
+--------------------------------------------------+
|                   Bildeveggen                    |
|            Hvor mange? [ 6 ]   [Lag vegg]        |
|   +-----------+  +-----------+  +-----------+    |
|   |  [bilde]  |  |  [bilde]  |  |  [bilde]  |    |
|   |  Bilde 1  |  |  Bilde 2  |  |  Bilde 3  |    |
|   +-----------+  +-----------+  +-----------+    |
+--------------------------------------------------+
```

**Krav – kryss av når du er ferdig**

- [ ] Et input-felt for antall, og en knapp som lager veggen.
- [ ] Hvert bilde ligger i sitt eget kort sammen med en bildetekst.
- [ ] Kortet er et element du lager selv med `createElement`.
- [ ] Både bildet og teksten henges inn i **kortet**, og kortet henges inn på siden.
- [ ] Alle bildene er forskjellige.
- [ ] Kortene har ramme eller bakgrunnsfarge, og ligger ved siden av hverandre.
- [ ] Trykker du på knappen flere ganger, hoper ikke kortene seg opp.

**Tenk over før du koder**

Du lager tre elementer i hver runde: kortet, bildet og teksten. Rekkefølgen på `appendChild`-kallene betyr noe. Hva må henges inn i hva — og hva må være på plass før kortet henges inn på siden?

**Hjelp til å komme i gang**

- Et kort er et `<div>`-element. Gi det en klasse med `kort.className = "kort";`, så kan du style alle kortene i CSS-en.
- Bildeteksten er et `<p>` med `textContent`, akkurat som i eksempel 2.
- For å få kortene ved siden av hverandre kan du bruke flexbox på `utskrift`.

**Ekstra utfordring**

- **★** La brukeren velge hvor store bildene skal være.
- **★** Gi hvert kort en overskrift i stedet for et avsnitt.
- **★★** Fargelegg annethvert kort. Hint: du trenger en variabel som husker hvilken farge forrige kort fikk.
- **★★** Vis bildenummeret bare på de fem første kortene, uansett hvor mange du lager.
- **★★★** Lag en knapp inne i hvert kort som bytter ut akkurat det bildet.

<!-- side -->

## Oppgave C: Sparegrisen

Du setter penger i banken og får renter hvert år. Hvor mange år tar det før du når sparemålet ditt? Lag filen `oppgave-c-sparegrisen.html`.

**Slik skal det se ut**

```text
+--------------------------------------------------+
|                   Sparegrisen                    |
|   Beløp [ 5000 ]  Rente [ 3 ]  Mål [ 10000 ]     |
|                   [Regn ut]                      |
|                 År 1: 5150 kr                    |
|                 År 2: 5304 kr                    |
|                      ...                         |
|          Du nådde målet etter 24 år.             |
+--------------------------------------------------+
```

Renter betyr at beløpet vokser med en viss prosent hvert år. Med 3 % rente blir 5000 kroner til 5150 kroner etter ett år.

**Krav – kryss av når du er ferdig**

- [ ] Tre input-felt: startbeløp, rente i prosent og sparemål.
- [ ] Programmet skriver ut beløpet for hvert år fram til målet er nådd.
- [ ] Hvert år er et eget element, laget med `createElement` og `appendChild`.
- [ ] Til slutt står det hvor mange år det tok.
- [ ] Trykker du på knappen flere ganger, hoper ikke årene seg opp.
- [ ] Programmet henger **aldri**, uansett hva brukeren skriver inn.

**Tenk over før du koder**

Hva skjer med løkka di hvis brukeren skriver `0` i rentefeltet? Hva med et sparemål som er lavere enn startbeløpet? Begge deler må programmet tåle.

**Hjelp til å komme i gang**

- Her er det ikke en teller som styrer løkka, men beløpet. Vilkåret handler om målet.
- Du trenger likevel en teller, til å holde styr på årene.
- Ørene blir stygge. Rund av beløpet med `Math.floor` før du skriver det ut.

**Test programmet med disse:** 5000 kroner, 3 % og mål 10000. Deretter 1000 kroner, 10 % og mål 2000. Prøv så 0 % rente, og til slutt et mål som er lavere enn startbeløpet.

**Ekstra utfordring**

- **★** Vis hvor mye du har tjent i renter til slutt, ikke bare sluttbeløpet.
- **★★** Legg til et felt for hvor mye du sparer ekstra hvert år.
- **★★** Fargelegg det året du passerte halvveis til målet.
- **★★★** Snu oppgaven: brukeren oppgir hvor mange år hun har, og programmet finner hvilken rente som trengs. Prøv deg fram med en løkke som øker renta litt om gangen.

<!-- side -->

## Oppgave D: Tre kron på rad

Programmet kaster en mynt om og om igjen til det får **tre kron etter hverandre**. Lag filen `oppgave-d-tre-kron.html`.

**Slik skal det se ut**

```text
+--------------------------------------------------+
|                 Tre kron på rad                  |
|                     [Start]                      |
|              Kast 1: kron  (1 på rad)            |
|              Kast 2: mynt  (0 på rad)            |
|              Kast 3: kron  (1 på rad)            |
|              Kast 4: kron  (2 på rad)            |
|              Kast 5: kron  (3 på rad)            |
|           Du klarte det på 5 kast!               |
+--------------------------------------------------+
```

**Krav – kryss av når du er ferdig**

- [ ] En knapp starter forsøket.
- [ ] Hvert kast gir tilfeldig `kron` eller `mynt`, og vises som et eget element.
- [ ] Hver linje viser hvor mange kron du har på rad akkurat da.
- [ ] Løkka stopper når du har tre kron på rad.
- [ ] Til slutt står det hvor mange kast du brukte totalt.

**Tenk over før du koder**

Du trenger to tellere som gjør helt forskjellige ting. Den ene teller alle kastene. Den andre teller kron på rad — og den skal ikke bare øke. Hva må skje med den når mynten lander på mynt?

**Hjelp til å komme i gang**

- Et myntkast er et tilfeldig tall som bare kan bli 1 eller 2. Bruk oppskriften fra hefte 3.
- Vilkåret i løkka handler om telleren for kron på rad, ikke om hva mynten viste sist.
- Inni løkka trenger du en `if`/`else` fra hefte 2.

Kjør programmet ti ganger, og legg merke til hvor forskjellig antall kast du trenger. Hva er det laveste antallet som i det hele tatt er mulig?

**Ekstra utfordring**

- **★** La brukeren velge hvor mange kron på rad som skal til.
- **★** Gi kron-linjene grønn tekst og mynt-linjene rød.
- **★★** Vis rekorden: det laveste antallet kast noen har klart på denne siden.
- **★★** Legg til en sikkerhetsgrense på 100 kast, og en melding hvis den nås.
- **★★★** Kjør hele forsøket tusen ganger uten å skrive ut linjene, og vis bare gjennomsnittlig antall kast. Hint: du trenger en løkke inni en løkke.

---

**Husk:** En `while`-løkke trenger alle fire delene — startverdi, vilkår, blokk og endring. Glemmer du endringen, henger siden. Og nye elementer lager du med **Lag – Fyll – Heng på**.