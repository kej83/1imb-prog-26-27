# Fasit og retteveiledning: Prøve i while-løkker

*Til læreren. Deles ikke ut.*

**Maks: 75 poeng.** Del A 24 · Del B 20 · Del C 12 · Del D 19.

> Prøven er laget for å måle **forståelse av løkker**, ikke syntakshukommelse. Trekk ikke for manglende semikolon, feil anførselstegn eller `document.write` skrevet litt feil. Trekk bare når løkka selv er feil.

---

## Del A — Hva skrives ut? *(2 poeng hver)*

Gi 2 poeng for helt riktig svar. Gi 1 poeng når rekkefølgen og mønsteret er riktig, men ett tall er feil (typisk én runde for mye eller for lite).

| Nr | Svar | Hva oppgaven tester |
| --- | --- | --- |
| A1 | `1 2 3 4` | Grunnleggende telling |
| A2 | `20 14 8 2` | Steg som ikke er 1, og at løkka stopper før den går under 0 |
| A3 | `Ferdig` | Løkke som kjører **null** ganger |
| A4 | `15` | Oppsamlingsvariabel |
| A5 | `162 og 4` | Verdien **etter** at løkka er ferdig, og en teller |
| A6 | `6 7 8` | `if` inni løkka |
| A7 | `1-10 3-9 5-8` | To variabler som beveger seg mot hverandre |
| A8 | `3` | Teller som nullstilles underveis |
| A9 | `321` | Tekst som bygges opp, og nedtelling |
| A10 | `12 4` | Løkke med to vilkår og `&&` |
| A11 | `1 4 7 10 20 40` | Endringen avhenger av en `if` inni løkka |
| A12 | `4 true` | Boolsk flagg, og at telleren rakk å øke én gang til |

**Verdt å merke seg ved retting**

- **A5** er den første som skiller: mange skriver `54` fordi de stopper ved siste verdi som oppfylte vilkåret, i stedet for verdien som brøt det.
- **A7** krever at eleven oppdaterer begge variablene i hodet. Vanlig feil: `1-10 3-9 5-8 7-7`.
- **A11** og **A12** er prøvens vanskeligste. I A12 er `i` blitt 4 fordi `i++` kjører *før* vilkåret sjekkes på nytt; svaret `3 true` viser at eleven er nesten framme.

---

## Del B — Finn den logiske feilen *(4 poeng hver)*

Gi 2 poeng for å finne feilen og 2 poeng for en rettelse som virker. En rettelse som er riktig i tankegangen, men skrevet litt feil, gir full uttelling.

**B1** · Ingenting inni løkka endrer `i`. Vilkåret `i <= 5` blir aldri `false`, så løkka går i det uendelige og siden henger.
*Rettelse:* legg `i++;` inn i blokka.

**B2** · Løkka stopper ved 9, fordi `i < 10` er `false` når `i` er 10. Programmet skriver `1 2 3 4 5 6 7 8 9`.
*Rettelse:* `while (i <= 10)`.

**B3** · `let antall = 0;` står **inni** løkka og nullstilles derfor for hver runde. I tillegg finnes ikke variabelen utenfor løkka, så den siste linja virker ikke.
*Rettelse:* flytt `let antall = 0;` opp, over `while`. Da skriver programmet `3`.

**B4** · `n--` kjører før utskriften, så det første tallet som skrives ut er 4 og det siste er 0. Programmet skriver `4 3 2 1 0`.
*Rettelse:* bytt om de to linjene, slik at `document.write` kommer først.

**B5** · `i` starter på 100, så løkka kjører bare én runde. Programmet skriver `100`.
*Rettelse:* `let i = 1;`. Riktig svar blir da `5050`.

---

## Del C — Forklar *(3 poeng hver)*

**C1** · Vilkåret sjekkes før første runde. Er det `false` med én gang, hoppes hele blokka over. Eksempel: `let i = 10;` med vilkåret `i < 5`.
*3 poeng:* forklaring + gyldig eksempel. *2 poeng:* bare det ene.

**C2** · Nei. Vilkåret sjekkes **før** hver runde, også før den aller første. Nettopp derfor kan en løkke kjøre null ganger.
*3 poeng krever at eleven sier «før», ikke bare «nei».*

**C3** · Siden henger når vilkåret aldri blir `false` — som regel fordi ingenting inni blokka endrer variabelen i vilkåret, eller fordi den endres feil vei. Faren ser du i koden ved å sjekke om noe inni blokka flytter variabelen mot at vilkåret blir `false`.
*2 poeng for årsaken, 1 poeng for hvordan man oppdager den på forhånd.*

**C4** · `appendChild` er glemt. Elementene ble laget i minnet, men aldri hengt inn på siden.

---

## Del D — Skriv kode

Her teller løkka, ikke skrivemåten. En løsning som ville virket om den ble renskrevet, gir full uttelling.

**D1** *(4 poeng)* · `let n = 3;` · `n <= 15` · `n += 3` (eller `n = n + 3`)
Gi 1 poeng for hvert riktige hull, og 1 poeng når alle tre spiller sammen.

**D2** *(4 poeng)* · En løkke fra 1 til 50 med en oppsamlingsvariabel. Riktig utskrift er `1275`, men eleven trenger ikke å ha regnet det ut.

```javascript
let i = 1;
let sum = 0;
while (i <= 50) {
  sum = sum + i;
  i++;
}
document.write(sum);
```

**D3** *(7 poeng)* · Riktig svar er **17 år** (500 + 17 × 30 = 1010).

```javascript
let boker = 500;
let ar = 0;
while (boker <= 1000) {
  boker = boker + 30;
  ar++;
}
document.write(ar);
```

Poengfordeling: 2 for riktig startverdi og teller, 2 for et vilkår som faktisk handler om 1000, 2 for at begge variablene oppdateres inni løkka, 1 for riktig utskrift. Vilkåret `boker < 1000` gir 16 år og er den vanligste feilen — trekk 2 poeng, ikke mer, siden løkka ellers er riktig.

**D4** *(4 poeng)* · Lag – Fyll – Heng på:

```javascript
let linje = document.createElement("p");
linje.textContent = "Hei";
utskrift.appendChild(linje);
```

Gi 1 poeng per linje, og 1 poeng for riktig rekkefølge.

---

## Forslag til poenggrenser

| Poeng | Karakter |
| --- | --- |
| 68–75 | 6 |
| 58–67 | 5 |
| 45–57 | 4 |
| 32–44 | 3 |
| 20–31 | 2 |
| 0–19 | 1 |

Grensene er et utgangspunkt. Del A alene gir 24 poeng, og en elev som har forstått hvordan en løkke kjører, men som ikke klarer å skrive kode fra bunnen, lander rundt karakteren 3 — det er tilsiktet.

---

## Etter prøven

Tre ting er verdt å gå gjennom i plenum:

1. **A5 og A12** — hva variablene inneholder *etter* at løkka er ferdig. Dette er den vanligste misforståelsen, og den dukker opp igjen i alle senere emner.
2. **B4** — rekkefølgen på linjene inni blokka. Koden er «riktig», men gjør feil ting.
3. **B3** — hvor variabler skal deklareres. Dette er samme poeng som i heftet, og det tåler en repetisjon.
