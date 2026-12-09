# Prøve: While-løkker

**Navn:** .................................................... **Klasse:** ................ **Dato:** ................

**Tid:** 60 minutter · **Hjelpemidler:** ingen · **Poeng:** 75

Denne prøven handler om å forstå hvordan en løkke kjører — ikke om å huske syntaks utenat. Du blir **ikke** trukket for små skrivefeil i koden. Det er tankegangen som teller.

Skriv svarene i feltene under hver oppgave. Står du fast, gå videre og kom tilbake.

---

## Del A — Hva skrives ut?

Programmene nedenfor kjører uten feil. Skriv nøyaktig hva som blir skrevet ut. *(2 poeng hver)*

**A1**

```javascript
let i = 1;
while (i <= 4) {
  document.write(i + " ");
  i++;
}
```

<div class="svarboks"></div>

**A2**

```javascript
let n = 20;
while (n > 0) {
  document.write(n + " ");
  n -= 6;
}
```

<div class="svarboks"></div>

**A3**

```javascript
let a = 5;
while (a > 10) {
  document.write("Hei ");
  a++;
}
document.write("Ferdig");
```

<div class="svarboks"></div>

**A4**

```javascript
let tall = 1;
let sum = 0;
while (tall <= 5) {
  sum = sum + tall;
  tall++;
}
document.write(sum);
```

<div class="svarboks"></div>

<div class="sidebryt"></div>

**A5**

```javascript
let x = 2;
let runder = 0;
while (x < 100) {
  x = x * 3;
  runder++;
}
document.write(x + " og " + runder);
```

<div class="svarboks"></div>

**A6**

```javascript
let n = 1;
while (n <= 8) {
  if (n > 5) {
    document.write(n + " ");
  }
  n++;
}
```

<div class="svarboks"></div>

**A7**

```javascript
let a = 1;
let b = 10;
while (a < b) {
  document.write(a + "-" + b + " ");
  a += 2;
  b -= 1;
}
```

<div class="svarboks"></div>

**A8**

```javascript
let i = 1;
let teller = 0;
while (i <= 6) {
  if (i === 3) {
    teller = 0;
  } else {
    teller++;
  }
  i++;
}
document.write(teller);
```

<div class="svarboks"></div>

<div class="sidebryt"></div>

**A9**

```javascript
let ord = "";
let n = 3;
while (n > 0) {
  ord = ord + n;
  n--;
}
document.write(ord);
```

<div class="svarboks"></div>

**A10**

```javascript
let poeng = 0;
let runde = 1;
while (poeng < 10 && runde <= 4) {
  poeng += 4;
  runde++;
}
document.write(poeng + " " + runde);
```

<div class="svarboks"></div>

**A11**

```javascript
let n = 1;
while (n < 50) {
  document.write(n + " ");
  if (n < 10) {
    n = n + 3;
  } else {
    n = n * 2;
  }
}
```

<div class="svarboks"></div>

**A12**

```javascript
let i = 1;
let funnet = false;
while (i <= 5 && funnet === false) {
  if (i === 3) {
    funnet = true;
  }
  i++;
}
document.write(i + " " + funnet);
```

<div class="svarboks"></div>

<div class="sidebryt"></div>

---

## Del B — Finn den logiske feilen

Programmene nedenfor har **ingen skrivefeil**. De kjører — men de gjør ikke det de skal. Forklar kort hva som er galt, og skriv hvordan du retter det. *(4 poeng hver)*

**B1** · Programmet skal skrive ut tallene fra 1 til 5.

```javascript
let i = 1;
while (i <= 5) {
  document.write(i + " ");
}
```

Hva er galt, og hvordan retter du det?

<div class="linje"></div>
<div class="linje"></div>
<div class="linje"></div>

**B2** · Programmet skal skrive ut tallene fra 1 til 10.

```javascript
let i = 1;
while (i < 10) {
  document.write(i + " ");
  i++;
}
```

Hva er galt, og hvordan retter du det?

<div class="linje"></div>
<div class="linje"></div>
<div class="linje"></div>

**B3** · Programmet skal skrive ut hvor mange av tallene fra 1 til 5 som er større enn 2. Svaret skulle blitt 3.

```javascript
let i = 1;
while (i <= 5) {
  let antall = 0;
  if (i > 2) {
    antall++;
  }
  i++;
}
document.write(antall);
```

Hva er galt, og hvordan retter du det?

<div class="linje"></div>
<div class="linje"></div>
<div class="linje"></div>

<div class="sidebryt"></div>

**B4** · Programmet skal skrive ut `5 4 3 2 1`.

```javascript
let n = 5;
while (n > 0) {
  n--;
  document.write(n + " ");
}
```

Hva skriver programmet ut i stedet, og hvordan retter du det?

<div class="linje"></div>
<div class="linje"></div>
<div class="linje"></div>

**B5** · Programmet skal legge sammen alle tallene fra 1 til 100.

```javascript
let i = 100;
let sum = 0;
while (i <= 100) {
  sum = sum + i;
  i++;
}
document.write(sum);
```

Hva skriver programmet ut i stedet, og hvordan retter du det?

<div class="linje"></div>
<div class="linje"></div>
<div class="linje"></div>

---

## Del C — Forklar

Svar med egne ord. Hele setninger. *(3 poeng hver)*

**C1** · En løkke kan kjøre null ganger. Forklar hvordan det kan skje, og gi et eksempel på en startverdi og et vilkår som gir null runder.

<div class="linje"></div>
<div class="linje"></div>
<div class="linje"></div>

**C2** · En elev sier: «Vilkåret i en while-løkke sjekkes etter hver runde.» Er det riktig? Begrunn svaret.

<div class="linje"></div>
<div class="linje"></div>
<div class="linje"></div>

**C3** · Hva er det som gjør at en nettside henger på grunn av en løkke? Hvordan kan du se faren i koden **før** du kjører programmet?

<div class="linje"></div>
<div class="linje"></div>
<div class="linje"></div>

**C4** · Et program lager ti bilder i en løkke. Det bruker `createElement` og setter `src` på hvert bilde, men ingenting vises på siden. Hva er mest sannsynlig glemt?

<div class="linje"></div>
<div class="linje"></div>

---

## Del D — Skriv kode

Små skrivefeil teller ikke. Det er løkka som skal være riktig.

**D1** · Fyll inn de tre hullene slik at programmet skriver ut `3 6 9 12 15`. *(4 poeng)*

```javascript
let n = __________;

while ( __________________ ) {
  document.write(n + " ");
  __________________;
}
```

**D2** · Skriv en løkke som legger sammen alle tall fra 1 til 50, og skriver ut summen til slutt. *(4 poeng)*

<div class="kodefelt"></div>

**D3** · Et bibliotek har 500 bøker og kjøper inn 30 nye hvert år. Skriv et program som finner ut hvor mange år det tar før biblioteket har **over 1000** bøker, og skriver ut antall år. *(7 poeng)*

<div class="kodefelt stor"></div>

**D4** · Skriv de tre kodelinjene som lager et nytt `<p>`-element med teksten «Hei», og får det til å vises inni elementet `utskrift`. *(4 poeng)*

<div class="kodefelt"></div>

---

*Slutt på prøven. Les gjennom Del A en gang til hvis du har tid — det er der det er lettest å tjene poeng.*
