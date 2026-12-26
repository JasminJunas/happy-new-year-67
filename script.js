// Change to new Date(2026, 0, 1) to test the unlocked version
const unlockTime = new Date(2027, 0, 1, 0, 0, 0);

function showMessage() {
    if (new Date() < unlockTime) return;
    const message = document.getElementById("message");
    message.style.display = "block";
    message.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function closeMessage() {
    document.getElementById("message").style.display = "none";
}

function playMusic() {
    const music = document.getElementById("music");
    const button = document.getElementById("musicBtn");

    if (music.paused) {
        music.play()
            .then(() => { button.textContent = "⏸ Pause Music"; })
            .catch((error) => {
                console.error("Music error:", error);
                alert("Cannot play music. Please check your music.mp3 file.");
            });
    } else {
        music.pause();
        button.textContent = "🎵 Play Music";
    }
}

function updatePage() {
    const difference = unlockTime - new Date();
    const locked = difference > 0;
    const countdown = document.getElementById("countdown");
    const button = document.querySelector('button[onclick="showMessage()"]');

    button.disabled = locked;
    button.style.opacity = locked ? "0.5" : "1";
    button.textContent = locked ? "🔒 Opens in 2027" : "💌 Open Greeting";

    if (!locked) {
        countdown.textContent = "🎉 Welcome to 2027!";
        return;
    }

    const days = Math.floor(difference / 86400000);
    const hours = Math.floor(difference / 3600000) % 24;
    const minutes = Math.floor(difference / 60000) % 60;
    const seconds = Math.floor(difference / 1000) % 60;

    countdown.textContent = `${days}d ${hours}h ${minutes}m ${seconds}s`;
}

updatePage();
setInterval(updatePage, 1000);