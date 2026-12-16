# 🎮 Move Player – flytt spilleren med piltastene

I dette prosjektet styrer du en blå firkant (spilleren) rundt på et spillbrett med piltastene. Akkurat nå kan spilleren bare gå **mot høyre**. Du skal bygge videre og gjøre det til et ordentlig lite spill.

## Filene i prosjektet

| Fil | Hva den gjør |
|---|---|
| `index.html` | Siden med spillbrettet (`#spillbrett`) og spilleren (`#spiller`) |
| `style.css` | Størrelse og farger. Spillbrettet er 400 × 250 px, spilleren er 25 × 25 px |
| `script.js` | Lytter etter tastetrykk og flytter spilleren 25 ganger i sekundet |

### Slik fungerer koden
1. `keydown` setter en variabel til `true` (f.eks. `flyttHoyre = true`) når en piltast trykkes ned.
2. `keyup` setter den tilbake til `false` når tasten slippes.
3. `setInterval(flytt, 40)` kjører `flytt()` hvert 40. millisekund og endrer `xPos`/`yPos` hvis en retning er aktiv.

> 💡 Fordi vi bruker variabler i stedet for å flytte direkte i `keydown`, kan flere taster være aktive samtidig. Det er dette som gjør skrå bevegelse mulig!

---

## Del 1 – Bevegelse i alle retninger
- [ ] Utvid `registrerRetning()` og `registrerStopp()` med `ArrowLeft`, `ArrowUp` og `ArrowDown`.
- [ ] Utvid `flytt()` så spilleren går til venstre, opp og ned. Bruk `yPos`, `yFart` og `spiller.style.top`.
- [ ] Test at spilleren går **på skrå** når du holder inne to piltaster samtidig (f.eks. opp + høyre).

> Tips: Bruk egne `if`-setninger for hver retning, ikke `else if`, ellers virker ikke skrå bevegelse.

## Del 2 – Videre arbeid

### 1. Animert figur i stedet for firkant
- [ ] Finn en animert GIF av en person som går (husk at du må ha lov til å bruke den).
- [ ] Bytt ut den blå bakgrunnen med bildet, f.eks. med `background-image` i CSS eller en `<img>` inne i `#spiller`.
- [ ] Juster bredde og høyde så figuren passer.

### 2. Snu figuren riktig vei
- [ ] Når spilleren går til venstre, skal figuren se mot venstre, og mot høyre når den går til høyre.
- [ ] Tips: `spiller.style.transform = "scaleX(-1)";` speiler figuren. `scaleX(1)` snur den tilbake.

### 3. Bakgrunnsmusikk
- [ ] Legg til et `<audio>`-element eller lag et `new Audio("musikk.mp3")` i JavaScript.
- [ ] Nettlesere stopper lyd som starter av seg selv. Start musikken første gang spilleren trykker på en tast.
- [ ] Bruk `loop = true` så musikken spiller om igjen, og skru ned `volume`.

### 4. Kollisjon med kanten av spillbrettet
- [ ] Spilleren skal ikke kunne gå ut av brettet.
- [ ] Venstre/topp: `xPos` og `yPos` kan ikke bli mindre enn `0`.
- [ ] Høyre/bunn: `xPos` kan ikke bli større enn `brettbredde - spillerbredde` (400 − 25). Tilsvarende for `yPos`.
- [ ] Ekstra: Hent størrelsene med `spillbrett.clientWidth` og `spiller.offsetWidth` i stedet for å skrive tallene rett inn.

---

## Del 3 – Utvidelser: gjør spillet proft og morsomt ⭐
Velg én eller flere:

1. **🪙 Samle mynter og poeng**
   Plasser en mynt et tilfeldig sted på brettet (`Math.random()`). Når spilleren treffer mynten, får du ett poeng, mynten flytter seg et nytt sted, og poengene vises i `#txtUt`. Spill gjerne en kort lydeffekt.

2. **⏱️ Tidsbegrensning**
   Gi spilleren 30 sekunder til å samle flest mulig mynter. Vis en nedtelling på skjermen og «Game over – du fikk X poeng!» når tiden er ute. Legg til en knapp for å spille igjen.

3. **👾 Fiende som jakter på deg**
   Lag en fiende som beveger seg sakte mot spilleren hver gang `flytt()` kjører. Treffer den deg, er spillet over. Fienden kan for eksempel bli litt raskere for hvert poeng du tar.

4. **🏃 Sprint med mellomromstasten**
   Mens du holder inne mellomrom, løper spilleren dobbelt så fort, men bare i 2 sekunder om gangen. Vis en «energimåler» som tømmes og lades opp igjen.

5. **🏆 Highscore som huskes**
   Lagre beste resultat med `localStorage`, så det er der neste gang siden åpnes. Vis «Ny rekord!» når noen slår den.

### Ekstra småting for de som vil ha mer
- Pen bakgrunn på spillbrettet (gress, gulv, verdensrommet …)
- Lik fart på skrå og rett frem (hint: Pytagoras 😉)
- Hindringer, som vegger eller steiner, som spilleren ikke kan gå gjennom

---

**Lykke til, og husk å teste ofte!** Åpne konsollen i nettleseren (F12) for å se feilmeldinger.