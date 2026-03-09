// Zugriff auf die HTML-Elemente
const mexican = document.getElementById("mexican");
const trump = document.getElementById("trump");
const score = document.getElementById("score");
const startBtn = document.getElementById("start-btn");

// Variablen für den Spielstatus
let gameRunning = false;
let gameLoop;
let isHit = false; // Verhindert Dauer-Kollision während der 0.5s Treffereffekt

// Bilder für den Treffer-Moment
const imgOriginal = 'url("https://cdn-icons-png.flaticon.com/512/1598/1598095.png")';
const imgDead = 'url("mexican.png")'; 

// Spielstart-Funktion
function startGame() {
  gameRunning = true;
  startBtn.style.display = "none"; // Start-Button verschwindet
  mexican.classList.remove("hidden"); // Figur wird sichtbar
  trump.classList.remove("hidden"); // Gegner wird sichtbar
  
  // Haupt-Game-Loop: Prüft alle 25ms auf Kollisionen
  gameLoop = setInterval(() => {
    // Holt die aktuelle Position beider Elemente auf dem Bildschirm
    let mexRect = mexican.getBoundingClientRect();
    let trumpRect = trump.getBoundingClientRect();

    // Kollisionscheck: Überschneiden der Boxen mit 10px Puffer für bessere Erkennung
    if (
        trumpRect.left < mexRect.right - 10 && 
        trumpRect.right > mexRect.left + 10 &&
        trumpRect.top < mexRect.bottom - 10 &&
        !isHit
    ) {
      handleCollision();
    } else if (!isHit) {
      // Wenn keine Kollision, Punktzahl bei jedem Intervall um 1 erhöhen
      score.innerText++;
    }
  }, 25);
}

// Funktion, die bei einer Kollision ausgeführt wird
function handleCollision() {
  isHit = true; // Blockiert weitere Kollisionsprüfungen für 0.5s
  score.innerText = 0; // Setzt Score auf 0
  
  mexican.classList.add("hit-effect"); // Startet CSS-Animation (Wackeln/Grau)
  mexican.style.backgroundImage = imgDead; // Ändert das Bild
  
  // Nach 0.5 Sekunden: Effekte rückgängig machen
  setTimeout(() => {
    mexican.classList.remove("hit-effect");
    mexican.style.backgroundImage = imgOriginal;
    isHit = false; // Erlaubt wieder Kollisionsprüfungen
  }, 500);
}

function jump() {
  if (gameRunning && !mexican.classList.contains("jump-animation")) {
    mexican.classList.add("jump-animation");
    
    // WICHTIG: Hier muss exakt dieselbe Zeit stehen wie im CSS (1.2s = 1200ms)
    setTimeout(() => {
        mexican.classList.remove("jump-animation");
    }, 700); 
  }
}

// Events: Mausklick startet das Spiel, Leertaste löst Sprung aus
startBtn.addEventListener("click", startGame);
document.addEventListener("keydown", (e) => { if(e.code === "Space") jump(); });