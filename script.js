
const player = document.getElementById("player");
const playPause = document.getElementById("playPause");
const progress = document.getElementById("progress");
const bar = progress.parentElement;
const barFill = document.getElementById("barFill");
const currentTimeLabel = document.getElementById("currentTime");

let isSeeking = false;
let lastShownSecond = -1;

playPause.addEventListener("click", () => {
    if (player.paused) {
        player.play().catch(() => {});
    } else {
        player.pause();
    }
});

// The icon follows the real audio state, so it never gets out of sync
player.addEventListener("play", () => {
    setPlayingUI(true);
});

player.addEventListener("pause", () => {
    setPlayingUI(false);
    updateProgress();
});

player.addEventListener("ended", () => {
    setPlayingUI(false);
    updateProgress();
});

function setPlayingUI(isPlaying) {
    playPause.classList.toggle("playing", isPlaying);
    playPause.setAttribute("aria-label", isPlaying ? "Pause" : "Play");
}

document.getElementById("rewind").onclick = () => {
    player.currentTime = Math.max(0, player.currentTime - 10);
};

document.getElementById("forward").onclick = () => {
    player.currentTime = Math.min(player.duration || 0, player.currentTime + 10);
};

// Normal timeupdate ticks. The CSS transition on .bar-fill glides between them.
player.addEventListener("timeupdate", updateProgress);
player.addEventListener("seeked", updateProgress);

function updateProgress() {
    if (!player.duration) return;
    if (!isSeeking) {
        setBar(player.currentTime / player.duration);
    }
    updateTimeLabel(player.currentTime);
}

function setBar(fraction) {
    barFill.style.transform = `scaleX(${fraction})`;
    progress.value = fraction * Number(progress.max);
}

function updateTimeLabel(seconds) {
    const whole = Math.floor(seconds);
    if (whole !== lastShownSecond) {
        lastShownSecond = whole;
        currentTimeLabel.textContent = formatTime(seconds);
    }
}

player.addEventListener("loadedmetadata", () => {
    document.getElementById("duration").textContent = formatTime(player.duration);
});

// Dragging: transition is switched off and the bar follows the pointer until release
progress.addEventListener("pointerdown", () => {
    isSeeking = true;
    bar.classList.add("seeking");
});

function stopSeeking() {
    if (!isSeeking) return;
    isSeeking = false;
    bar.classList.remove("seeking");
    updateProgress();
}

window.addEventListener("pointerup", stopSeeking);
window.addEventListener("pointercancel", stopSeeking);

progress.addEventListener("input", () => {
    if (player.duration) {
        const fraction = progress.value / Number(progress.max);
        setBar(fraction);
        player.currentTime = fraction * player.duration;
        updateTimeLabel(player.currentTime);
    }
});

function formatTime(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${String(sec).padStart(2, "0")}`;
}
