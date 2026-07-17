// =========================
// LOADER
// =========================

window.addEventListener("load", () => {
    setTimeout(() => {
        document.getElementById("loader").style.display = "none";
    }, 2000);
});

// =========================
// TYPING EFFECT
// =========================

const typing = document.getElementById("typing");

const words = [
    "Computer Science Student",
    "Future Software Engineer",
    "Frontend Developer",
    "Welcome to Project Eclipse"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];

    if (!deleting) {
        typing.textContent = currentWord.substring(0, charIndex++);
    } else {
        typing.textContent = currentWord.substring(0, charIndex--);
    }

    if (!deleting && charIndex === currentWord.length + 1) {
        deleting = true;
        setTimeout(typeEffect, 1200);
        return;
    }

    if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
    }

    setTimeout(typeEffect, deleting ? 50 : 100);
}

typeEffect();

// =========================
// EXPLORE BUTTON
// =========================

document.getElementById("exploreBtn").addEventListener("click", () => {
    document.getElementById("about").scrollIntoView({
        behavior: "smooth"
    });
});

// =========================
// TERMINAL
// =========================

const terminal = document.getElementById("terminalText");

const lines = [
    "Initializing system...",
    "Loading portfolio...",
    "Access Granted.",
    "Welcome, Sue.",
    "Status: Online",
    "Dream: Software Engineer",
    "Mission: Build amazing things."
];

let i = 0;

function terminalTyping() {

    if (i < lines.length) {

        terminal.textContent += "\n" + lines[i];

        i++;

        setTimeout(terminalTyping, 700);

    }

}

setTimeout(terminalTyping, 2500);

// =========================
// SECRET POPUP
// =========================

document.getElementById("secretBtn").addEventListener("click", () => {

    document.getElementById("popup").style.display = "flex";

});

document.getElementById("closePopup").addEventListener("click", () => {

    document.getElementById("popup").style.display = "none";

});