
const player = document.getElementById("player");
const playPause = document.getElementById("playPause");
const playIcon = document.getElementById("playIcon");
const progress = document.getElementById("progress");

playPause.addEventListener("click", () => {
    if (player.paused) {
        player.play();
        playIcon.src = "icons/pause.svg";
    } else {
        player.pause();
        playIcon.src = "icons/play.svg";
    }
});

document.getElementById("rewind").onclick = () => {
    player.currentTime = Math.max(0, player.currentTime - 10);
};

document.getElementById("forward").onclick = () => {
    player.currentTime = Math.min(player.duration || 0, player.currentTime + 10);
};

player.addEventListener("timeupdate", () => {
    if (player.duration) {
        progress.value = (player.currentTime / player.duration) * 100;
        document.getElementById("currentTime").textContent = formatTime(player.currentTime);
    }
});

player.addEventListener("loadedmetadata", () => {
    document.getElementById("duration").textContent = formatTime(player.duration);
});

progress.addEventListener("input", () => {
    if (player.duration) {
        player.currentTime = (progress.value / 100) * player.duration;
    }
});

player.addEventListener("ended", () => {
    playIcon.src = "icons/play.svg";
});

function formatTime(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${String(sec).padStart(2, "0")}`;
}
