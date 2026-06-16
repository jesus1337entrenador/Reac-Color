const colors = [
    { name: "ROJO", color: "#ff0000" },
    { name: "AZUL", color: "#0066ff" },
    { name: "VERDE", color: "#00aa00" },
    { name: "AMARILLO", color: "#ffd000" }
];

let previousColor = null;
let sessionTimer;
let stimulusCounter = 0;

const startBtn = document.getElementById("startBtn");
const configScreen = document.getElementById("configScreen");
const trainingScreen = document.getElementById("trainingScreen");
const colorName = document.getElementById("colorName");
const timerDisplay = document.getElementById("timer");

startBtn.addEventListener("click", startSession);
function enterFullscreen() {

    if (document.documentElement.requestFullscreen) {

        document.documentElement.requestFullscreen();

    } else if (document.documentElement.webkitRequestFullscreen) {

        document.documentElement.webkitRequestFullscreen();

    } else if (document.documentElement.msRequestFullscreen) {

        document.documentElement.msRequestFullscreen();

    }

}
function startSession() {

    



    let duration = parseInt(
        document.getElementById("duration").value
    );

    let showText =
        document.getElementById("showText").checked;

    let soundEnabled =
        document.getElementById("soundEnabled").checked;

    let minInterval =
        parseFloat(document.getElementById("minInterval").value);

    let maxInterval =
        parseFloat(document.getElementById("maxInterval").value);
        let stimulusDuration =
parseFloat(
document.getElementById("stimulusDuration").value
);
       
let activeColors = [];

if(document.getElementById("redEnabled").checked)
activeColors.push(colors[0]);

if(document.getElementById("blueEnabled").checked)
activeColors.push(colors[1]);

if(document.getElementById("greenEnabled").checked)
activeColors.push(colors[2]);

if(document.getElementById("yellowEnabled").checked)
activeColors.push(colors[3]);

if(activeColors.length < 2){
alert("Debes seleccionar al menos 2 colores");
location.reload();
return;
}


configScreen.style.display = "none";
trainingScreen.style.display = "flex";
enterFullscreen();
    let remainingTime = duration;

    trainingScreen.style.backgroundColor = "black";

    timerDisplay.textContent =
        "Tiempo restante: " + remainingTime + " s";

    sessionTimer = setInterval(() => {

        remainingTime--;

        timerDisplay.textContent =
            "Tiempo restante: " + remainingTime + " s";

        if (remainingTime <= 0) {

            clearInterval(sessionTimer);

            colorName.textContent = "";

            trainingScreen.style.backgroundColor = "black";

            trainingScreen.style.display = "none";

document.getElementById("resultScreen").style.display = "flex";

document.getElementById("resultStimuli").textContent =
    "Estímulos mostrados: " + stimulusCounter;
        }

    }, 1000);

    scheduleNextStimulus(
minInterval,
maxInterval,
showText,
soundEnabled,
activeColors,
stimulusDuration
);


}

function scheduleNextStimulus(
minInterval,
maxInterval,
showText,
soundEnabled,
activeColors,
stimulusDuration
)

 {

    const waitTime =
        (Math.random() * (maxInterval - minInterval) +
        minInterval) * 1000;

    setTimeout(() => {

        showStimulus(
showText,
soundEnabled,
activeColors
);


        setTimeout(() => {

            trainingScreen.style.backgroundColor = "black";
            colorName.textContent = "";

            scheduleNextStimulus(
    minInterval,
    maxInterval,
    showText,
    soundEnabled,
    activeColors,
    stimulusDuration
);


        }, stimulusDuration * 1000);

    }, waitTime);
}

function showStimulus(
showText,
soundEnabled,
activeColors
)
 {

    let selected;

    do {

        selected =
activeColors[
Math.floor(
Math.random() * activeColors.length
)
];


    } while (
        previousColor &&
        selected.name === previousColor.name
    );

    previousColor = selected;

    trainingScreen.style.backgroundColor =
        selected.color;

    if (showText) {

        colorName.textContent = selected.name;

    } else {

        colorName.textContent = "";
    }

    stimulusCounter++;

    if (soundEnabled) {

        playBeep();
    }
}

function playBeep() {

    const audioContext =
        new (window.AudioContext ||
        window.webkitAudioContext)();

    const oscillator =
        audioContext.createOscillator();

    oscillator.type = "sine";

    oscillator.frequency.value = 1000;

    oscillator.connect(audioContext.destination);

    oscillator.start();

    oscillator.stop(
        audioContext.currentTime + 0.1
    );
}
function startCountdown(
    minInterval,
    maxInterval,
    showText,
    soundEnabled,
    activeColors,
    stimulusDuration
){

    trainingScreen.style.backgroundColor = "black";

    let count = 3;

    colorName.textContent = count;

    const countdown = setInterval(() => {

        count--;

        if(count > 0){

            colorName.textContent = count;

        }

        else if(count === 0){

            colorName.textContent = "¡YA!";

        }

        else{

```
clearInterval(countdown);

colorName.textContent = "";

scheduleNextStimulus(
    minInterval,
    maxInterval,
    showText,
    soundEnabled,
    activeColors,
    stimulusDuration
);
```

}


    },1000);

}
if ("serviceWorker" in navigator) {

    window.addEventListener("load", () => {

        navigator.serviceWorker.register("service-worker.js")

        .then(() => {

            console.log("Service Worker registrado");

        })

        .catch(error => {

            console.log("Error:", error);

        });

    });

}