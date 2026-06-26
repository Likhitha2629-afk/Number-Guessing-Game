let secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
let score = 100;
let bestScore = localStorage.getItem("bestScore") || 0;

document.getElementById("bestScore").textContent = bestScore;

function checkGuess() {
    const guess = Number(document.getElementById("guessInput").value);
    const message = document.getElementById("message");

    if (!guess || guess < 1 || guess > 100) {
        message.textContent = "⚠️ Please enter a number between 1 and 100.";
        return;
    }

    attempts++;
    score -= 10;

    document.getElementById("attempts").textContent = attempts;
    document.getElementById("score").textContent = Math.max(score, 0);

    if (guess === secretNumber) {
        message.innerHTML = `🎉 Congratulations! You guessed the number <b>${secretNumber}</b>.`;

        if (score > bestScore) {
            bestScore = score;
            localStorage.setItem("bestScore", bestScore);
            document.getElementById("bestScore").textContent = bestScore;
        }
    } else if (guess < secretNumber) {
        message.textContent = "📉 Too Low! Try again.";
    } else {
        message.textContent = "📈 Too High! Try again.";
    }

    document.getElementById("guessInput").value = "";
}

function restartGame() {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    score = 100;

    document.getElementById("attempts").textContent = attempts;
    document.getElementById("score").textContent = score;
    document.getElementById("message").textContent = "Start guessing!";
    document.getElementById("guessInput").value = "";
}
