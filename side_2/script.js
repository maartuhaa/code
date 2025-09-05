
function goBack() {
    window.history.back();
}

function showPopup(text) { 
    document.getElementById("popup-text").innerText = text;
    document.getElementById("popup").classList.remove("hidden");
    document.getElementById("overlay").classList.remove("hidden");
}

function closePopup() {
    document.getElementById("popup").classList.add("hidden");
    document.getElementById("overlay").classList.add("hidden");
}

function revealPiece(id) {
    document.getElementById(id).classList.add("revealed");
    document.querySelector(`#${id} .overlay`).classList.add("hidden");
    document.querySelector(`#${id} .task-text`).classList.add("hidden");
}

function checkChest(choice) {
    if (choice === 3) {
        showPopup("Well done! You found the treasure!");
        revealPiece("piece1");
    } else {
        showPopup("Try again.");
    }
}

function checkNumber() {
    let guess = document.getElementById("numberGuess").value;
    if (guess == 7) {
        showPopup("Great job! You guessed the number!");
        revealPiece("piece2");
    } else {
        showPopup("Try again.");
    }
}

function checkRiddle() {
    let answer = document.getElementById("riddleAnswer").value.toLowerCase().trim();
    if (answer === "piano") {
        showPopup("Awesome! You solved the riddle!");
        revealPiece("piece3");
    } else {
        showPopup("Try again.");
    }
}

function checkObjects() {
    let count = document.getElementById("countObjects").value.trim();
    if (count === "10") {
        showPopup("Good work! You counted correctly!");
        revealPiece("piece4");
    } else {
        showPopup("Try again.");
    }
}

function checkConnection() {
    let answer = document.getElementById("connection").value.toLowerCase().trim();
    if (answer === "pirates") {
        showPopup("Great job! These objects are related to pirates!");
        revealPiece("piece5");
    } else {
        showPopup("Try again.");
    }
}

function checkOddOne() {
    let answer = document.getElementById("oddOneOut").value.toLowerCase().trim();
    if (answer === "basketball") {
        showPopup("Correct! Basketball is the odd one out.");
        revealPiece("piece6");
    } else {
        showPopup("Try again.");
    }
}
