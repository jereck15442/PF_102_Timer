let timerValue = 60, interval;

const timerDisplay = document.getElementById("timer");
const timeUpMessage = document.getElementById("timeUpMessage");

function updateTimer() {
    timerDisplay.textContent = timerValue;
}

function startTimer() {
    if (interval) return;
    interval = setInterval(() => {
        if (timerValue > 0) {
            timerValue--;
            updateTimer();
        } else {
            document.getElementById("timer").textContent = "Time's up!";
            clearInterval(interval);
            timeUpMessage.style.display = "block";
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(interval);
    interval = null;
}

function stopTimer() {
    clearInterval(interval);
    timerValue = 60;
    updateTimer();
    timeUpMessage.style.display = "none";
}

document.getElementById("start").addEventListener("click", startTimer);
document.getElementById("pause").addEventListener("click", pauseTimer);
document.getElementById("stop").addEventListener("click", stopTimer);