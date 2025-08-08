let timer;
let startTime;
let elapsedTime = 0;
let running = false;

const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const lapBtn = document.getElementById('lapBtn');
const laps = document.getElementById('laps');

// Format time as mm:ss:ms
function formatTime(ms) {
    const milliseconds = Math.floor((ms % 1000) / 10);
    const seconds = Math.floor((ms / 1000) % 60);
    const minutes = Math.floor((ms / (1000 * 60)) % 60);

    return (
        (minutes < 10 ? "0" : "") + minutes + ":" +
        (seconds < 10 ? "0" : "") + seconds + ":" +
        (milliseconds < 10 ? "0" : "") + milliseconds
    );
}

// Update display every 10ms
function updateTime() {
    const now = Date.now();
    elapsedTime = now - startTime;
    display.textContent = formatTime(elapsedTime);
}

// Start/Stop toggle
startBtn.addEventListener('click', () => {
    if (!running) {
        startTime = Date.now() - elapsedTime;
        timer = setInterval(updateTime, 10);
        running = true;
        startBtn.textContent = "Stop";
        startBtn.classList.remove("green-btn");
        startBtn.classList.add("red-btn");
        lapBtn.textContent = "Lap";
        lapBtn.classList.remove("green-btn");
        lapBtn.classList.add("gray-btn");
    } else {
        clearInterval(timer);
        running = false;
        startBtn.textContent = "Start";
        startBtn.classList.remove("red-btn");
        startBtn.classList.add("green-btn");
        lapBtn.textContent = "Reset";
    }
});

// Lap/Reset toggle
lapBtn.addEventListener('click', () => {
    if (running) {
        const li = document.createElement('li');
        li.textContent = formatTime(elapsedTime);
        laps.insertBefore(li, laps.firstChild);
    } else {
        elapsedTime = 0;
        display.textContent = "00:00:00";
        laps.innerHTML = "";
    }
});
