const memories = [

    "Your place in my life didn't disappear just because my life changed.",

    "I still remember the little things that made our friendship special.",

    "You are someone I can be completely stupid and comfortable around.",

    "I don't want you to feel like you have to compete with anyone.",

    "If I ever made you feel ignored, your feelings are valid.",

    "The distance between us doesn't erase everything we've shared.",

    "You can still tell me when something is bothering you.",

    "I don't expect our friendship to stay exactly the same forever. I just want it to stay real.",

    "Even when life gets busy, that doesn't mean I've stopped caring.",

    "And no matter how much life changes, I don't want to lose this friendship."
];

let memoryIndex = 0;

function nextScreen(id) {

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    const next = document.getElementById(id);

    if (next) {
        next.classList.add("active");
    }
}


function nextMemory() {

    memoryIndex++;

    if (memoryIndex >= memories.length) {

        document.getElementById("memoryNumber").innerText =
            "ONE LAST THING";

        document.getElementById("memoryText").innerText =
            "I don't want to just tell you that you're important. I want to understand how our friendship feels to you.";

        document.querySelector("#things button").innerText =
            "Tell me honestly →";

        document.querySelector("#things button").onclick =
            function () {
                nextScreen("checkin");
            };

        return;
    }

    document.getElementById("memoryNumber").innerText =
        String(memoryIndex + 1).padStart(2, "0") + " / 10";

    document.getElementById("memoryText").innerText =
        memories[memoryIndex];
}
let friendshipAnswers = {};

function answer(question, value, next) {

    friendshipAnswers["question" + question] = value;

    nextScreen(next);
}


function saveTextAnswer() {

    const answerText =
        document.getElementById("missAnswer").value.trim();

    friendshipAnswers["whatSheMisses"] =
        answerText || "She didn't write anything.";

    nextScreen("finalCheck");
}
function showFinalMessage() {

    nextScreen("secret");

}
const bgMusic = document.getElementById("bgMusic");

let musicStarted = false;

// Get the last saved position
const savedTime = localStorage.getItem("friendshipMusicTime");

if (savedTime) {
    bgMusic.addEventListener("loadedmetadata", function () {
        bgMusic.currentTime = parseFloat(savedTime);
    });
}


// Start music after her first interaction
function startMusic() {

    if (musicStarted) return;

    bgMusic.volume = 0.5;

    bgMusic.play()
        .then(() => {
            musicStarted = true;
        })
        .catch(() => {
            console.log("Waiting for user interaction...");
        });
}


// Save the current position regularly
setInterval(function () {

    if (!bgMusic.paused) {
        localStorage.setItem(
            "friendshipMusicTime",
            bgMusic.currentTime
        );
    }

}, 1000);


// Also save when leaving the page
window.addEventListener("beforeunload", function () {

    localStorage.setItem(
        "friendshipMusicTime",
        bgMusic.currentTime
    );

});


document.addEventListener("click", startMusic, { once: true });
document.addEventListener("touchstart", startMusic, { once: true });

document.addEventListener("click", startMusic, { once: true });
document.addEventListener("touchstart", startMusic, { once: true });
document.querySelectorAll(".health-option").forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedHealth = this.getAttribute("data-health");

        friendshipAnswers["friendshipHealth"] = selectedHealth;

        nextScreen("reassurance");

    });

});