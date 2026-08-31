/* =========================
   HIDE ALL SCREENS
========================= */

function hideAllScreens() {

    const screens = document.querySelectorAll(".screen");

    screens.forEach(screen => {
        screen.classList.remove("active");
    });

}


/* =========================
   UNLOCK
========================= */

function unlockWebsite() {

    const pin = document.getElementById("pin").value;

    const errorMessage =
        document.getElementById("error-message");


    if (pin === "830902") {

        hideAllScreens();

        document
            .getElementById("reveal-screen")
            .classList.add("active");

    } else {

        errorMessage.textContent =
            "Hmm… try again ❤️";

    }

}


/* =========================
   PROOF
========================= */

function showProof() {

    hideAllScreens();

    document
        .getElementById("proof-screen")
        .classList.add("active");

}


/* =========================
   SONG
========================= */

function showSong() {

    hideAllScreens();

    document
        .getElementById("song-screen")
        .classList.add("active");

}

function playSong() {

    const songUrl = "https://music.apple.com/za/album/the-blessing-live/1502315705?i=1502316160";

    window.open(songUrl, "_blank", "noopener,noreferrer");

}


/* =========================
   MESSAGE INTRODUCTION
========================= */

function showMessageIntro() {

    hideAllScreens();

    document
        .getElementById("message-intro")
        .classList.add("active");

}


/* =========================
   ONE AND ONLY MESSAGE
========================= */

function showMessage() {

    hideAllScreens();

    document
        .getElementById("message-screen")
        .classList.add("active");

}