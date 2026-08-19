const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const message = document.getElementById("message");
const successScreen = document.getElementById("successScreen");

let attempts = 0;
let yesSize = 1;
let noSize = 1;

const messages = [
    "Почти! 😏",
    "Хвана ли ме?",
    "Няма да стане 😂",
    "Опитай пак!",
    "Не 😈",
    "Хаха!",
    "Няма шанс!",
    "Добре де 😭"
];

// Add the date ABOVE the question
const question = document.querySelector(".question");

const dateText = document.createElement("p");

dateText.textContent = "Сряда в 22:00";

dateText.style.margin = "0 0 8px";
dateText.style.fontSize = "20px";
dateText.style.fontWeight = "bold";
dateText.style.color = "white";

question.insertBefore(dateText, question.firstChild);

// YES BUTTON
yesButton.addEventListener("click", function () {

    successScreen.classList.add("show");

});


// MOVE NO BUTTON
function moveNoButton(event) {

    event.preventDefault();

    attempts++;

    // Make NO smaller
    noSize *= 0.9;

    if (noSize < 0.4) {
        noSize = 0.4;
    }

    noButton.style.transform = `scale(${noSize})`;


    // Make YES bigger
    yesSize *= 1.07;

    if (yesSize > 2) {
        yesSize = 2;
    }

    yesButton.style.transform = `scale(${yesSize})`;


    // Random position
    const padding = 20;

    const maxX =
        window.innerWidth -
        noButton.offsetWidth -
        padding;

    const maxY =
        window.innerHeight -
        noButton.offsetHeight -
        padding;

    const x =
        Math.random() * (maxX - padding) + padding;

    const y =
        Math.random() * (maxY - padding) + padding;


    noButton.style.position = "fixed";
    noButton.style.left = `${x}px`;
    noButton.style.top = `${y}px`;


    // Message
    const messageIndex =
        Math.min(attempts - 1, messages.length - 1);

    message.textContent = messages[messageIndex];
    message.classList.add("show");


    // Change button text
    if (attempts >= 5) {
        noButton.textContent = "Не 😈";
    }

    if (attempts >= 10) {
        noButton.textContent = "😭";
    }
}


// PC
noButton.addEventListener(
    "mouseenter",
    moveNoButton
);


// PHONE
noButton.addEventListener(
    "touchstart",
    moveNoButton,
    { passive: false }
);


// =================================
// PC
// =================================

noButton.addEventListener(
    "mouseenter",
    moveNoButton
);


// =================================
// FLOATING HEARTS
// =================================

function createHearts() {

    const heartCharacters = [
        "❤️",
        "💕",
        "💗",
        "💖"
    ];


    for (let i = 0; i < 18; i++) {

        const heart =
            document.createElement("div");

        heart.className = "heart";

        heart.textContent =
            heartCharacters[
                Math.floor(
                    Math.random() *
                    heartCharacters.length
                )
            ];


        heart.style.left =
            Math.random() * 100 + "%";

        heart.style.animationDuration =
            (6 + Math.random() * 8) + "s";

        heart.style.animationDelay =
            Math.random() * 8 + "s";

        heart.style.fontSize =
            (12 + Math.random() * 18) + "px";


        hearts.appendChild(heart);

    }

}

createHearts();


// =================================
// CONFETTI
// =================================

function createConfetti() {

    const container =
        document.querySelector(".confetti");


    const pieces = [
        "❤️",
        "💕",
        "💖",
        "✨",
        "🎉",
        "🥰"
    ];


    for (let i = 0; i < 80; i++) {

        const piece =
            document.createElement("div");

        piece.textContent =
            pieces[
                Math.floor(
                    Math.random() *
                    pieces.length
                )
            ];


        piece.style.position =
            "fixed";

        piece.style.left =
            Math.random() * 100 + "vw";

        piece.style.top =
            "-50px";

        piece.style.fontSize =
            (15 + Math.random() * 25) + "px";

        piece.style.zIndex = "101";

        piece.style.animation =
            `confettiFall ${
                2 + Math.random() * 3
            }s linear forwards`;


        container.appendChild(piece);

    }

}


// Add confetti animation
const style =
    document.createElement("style");

style.textContent = `
@keyframes confettiFall {

    to {
        transform:
            translateY(110vh)
            rotate(720deg);

        opacity: 0;
    }

}
`;

document.head.appendChild(style);