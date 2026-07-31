// Loading screen
setTimeout(() => {
    document.getElementById("loading").style.display = "none";
}, 3000);

// Typing Effect
const text = `Since 14 December 2023, every moment with you has become a beautiful memory. Thank you for being part of my life, Arushi. Happy Girlfriend Day. ❤️`;

let i = 0;

function typingEffect() {
    if (i < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typingEffect, 50);
    }
}

typingEffect();

// Open Letter
document.getElementById("letterBtn").addEventListener("click", () => {

    let letter = document.getElementById("letter");

    if (letter.style.display === "block") {
        letter.style.display = "none";
    } else {
        letter.style.display = "block";
    }
});

// Love Messages
const messages = [
    "❤️ Your smile makes every day brighter.",
    "🌸 You make ordinary moments feel special.",
    "✨ Talking to you always feels comforting.",
    "💖 You are one of the best parts of my life.",
    "🥰 Thank you for all the memories we've made.",
    "🌙 Every day with you feels meaningful."
];

document.getElementById("loveBtn").addEventListener("click", () => {

    const random =
        messages[Math.floor(Math.random() * messages.length)];

    document.getElementById("loveText").innerHTML = random;
});

// Days Counter
const startDate = new Date("December 14, 2023");
const today = new Date();

const difference = today - startDate;

const totalDays = Math.floor(
    difference / (1000 * 60 * 60 * 24)
);

document.getElementById("days").innerHTML =
    totalDays + " Days ❤️";

// Floating Hearts
function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    const hearts = ["❤️", "💖", "💕", "🌸"];

    heart.innerHTML =
        hearts[Math.floor(Math.random() * hearts.length)];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (20 + Math.random() * 20) + "px";

    heart.style.animationDuration =
        (4 + Math.random() * 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 7000);
}

setInterval(createHeart, 300);