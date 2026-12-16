let spiller = document.getElementById("spiller");
let spillbrett = document.getElementById("spillbrett");
let txtUt = document.getElementById("txtUt");
// Legg til lytter etter tastetrykk på hele nettsiden (document)
document.addEventListener("keydown", registrerRetning);
document.addEventListener("keyup", registrerStopp);
// Startposisjon spiller: 
// top:50px;
// left: 100px;
let xPos = 100;
let yPos = 50;
let xFart = 3;
let yFart = 2;


let flyttHoyre = false;


function flytt(event) {
    if (flyttHoyre) {
        xPos += xFart;
        spiller.style.left = `${xPos}px`;
    }
    // TODO: fiks flytting i alle retninger
}

function registrerRetning(event) {
   //TODO
   if(event.key === "ArrowRight") {
        flyttHoyre = true;
   }
  
   // TODO: Utvid for de andre piltastene
}

function registrerStopp(event) {
    if(event.key === "ArrowRight") {
        flyttHoyre = false;
   }
   // TODO: Utvid for de andre piltastene
}

// Kjør funksjonen flytt hvert 40. ms. Dvs. 25 ganger per sekund.
setInterval(flytt, 40);
