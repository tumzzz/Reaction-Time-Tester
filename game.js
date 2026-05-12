let round = 0;
let score = 0;
let startTime = 0;
let ready = false;
let falseStarts = 0;
let reactionTimes = [];
let totalRounds = 8;
let difficulty = "medium";
let timeout;



function getPlayerName() {

    let savedName = localStorage.getItem("playerName");

    if (savedName === null || savedName.trim() === "") {
        return "Player";
    }

    return savedName;
}



window.onload = function () {

    document.getElementById("displayPlayer").innerText = getPlayerName();

    difficulty = localStorage.getItem("difficulty") || "medium";

    totalRounds = parseInt(localStorage.getItem("rounds")) || 8;

    document.getElementById("displayRound").innerText = "0 / " + totalRounds;

};



document.getElementById("startBtn").onclick = startGame;
document.getElementById("nextRoundBtn").onclick = nextRound;
document.getElementById("resetBtn").onclick = resetGame;
document.getElementById("backBtn").onclick = goBack;
document.getElementById("saveBtn").onclick = saveSession;
document.getElementById("loadBtn").onclick = loadSession;
document.getElementById("signalArea").onclick = checkClick;



function startGame() {

    round = 0;
    score = 0;
    falseStarts = 0;
    reactionTimes = [];

    updateStats();

    nextRound();

}



function nextRound() {

    if (round >= totalRounds) {

        showFinalResults();
        return;

    }

    round++;

    updateStats();

    startRound();

}



function startRound() {

    ready = false;

    let box = document.getElementById("signalArea");

    box.innerText = "WAIT...";
    box.style.backgroundColor = "red";

    let delay = getDelay();

    timeout = setTimeout(function () {

        box.innerText = "CLICK!";
        box.style.backgroundColor = "green";

        startTime = Date.now();
        ready = true;

    }, delay);

}



function getDelay() {

    if (difficulty === "easy") {
        return Math.random() * 3000 + 3000;
    }

    if (difficulty === "hard") {
        return Math.random() * 2000 + 1000;
    }

    return Math.random() * 2500 + 2000;

}



function checkClick() {

    let results = document.getElementById("resultsArea");

    let log = document.getElementById("logArea");

    if (ready === true) {

        let time = Date.now() - startTime;

        reactionTimes.push(time);

        score++;

        ready = false;

        results.innerText = "Round " + round + ": " + time + " ms";

        log.innerHTML += "<br>Round " + round + ": " + time + " ms";

        updateStats();

        if (round >= totalRounds) {

            showFinalResults();

        }

    } else {

        falseStarts++;

        document.getElementById("displayFalseStarts").innerText = falseStarts;

        clearTimeout(timeout);

        alert("Too early! False start.");

    }

}



function updateStats() {

    document.getElementById("displayRound").innerText = round + " / " + totalRounds;

    document.getElementById("displayScore").innerText = score;

    document.getElementById("displayFalseStarts").innerText = falseStarts;

    if (reactionTimes.length > 0) {

        let best = Math.min(...reactionTimes);

        document.getElementById("displayBestTime").innerText = best + " ms";

        let total = 0;

        for (let i = 0; i < reactionTimes.length; i++) {

            total += reactionTimes[i];

        }

        let avg = Math.floor(total / reactionTimes.length);

        document.getElementById("displayAverageTime").innerText = avg + " ms";

    } else {

        document.getElementById("displayBestTime").innerText = "-";

        document.getElementById("displayAverageTime").innerText = "-";

    }

}



function showFinalResults() {

    ready = false;

    clearTimeout(timeout);

    document.getElementById("signalArea").innerText = "GAME OVER";
    document.getElementById("signalArea").style.backgroundColor = "gray";

    alert("All rounds completed! Final score: " + score + " / " + totalRounds);

}



function saveSession() {

    localStorage.setItem("savedRound", round);

    localStorage.setItem("savedScore", score);

    localStorage.setItem("savedFalseStarts", falseStarts);

    localStorage.setItem("savedTimes", JSON.stringify(reactionTimes));

    alert("Session saved!");

}



function loadSession() {

    round = parseInt(localStorage.getItem("savedRound")) || 0;

    score = parseInt(localStorage.getItem("savedScore")) || 0;

    falseStarts = parseInt(localStorage.getItem("savedFalseStarts")) || 0;

    reactionTimes = JSON.parse(localStorage.getItem("savedTimes")) || [];

    updateStats();

    alert("Session loaded!");

}



function resetGame() {

    if (confirm("Reset game?")) {

        round = 0;
        score = 0;
        falseStarts = 0;
        ready = false;

        reactionTimes = [];

        clearTimeout(timeout);

        updateStats();

        document.getElementById("signalArea").innerText = "WAIT...";

        document.getElementById("signalArea").style.backgroundColor = "gray";

        document.getElementById("resultsArea").innerText = "No results yet.";

        document.getElementById("logArea").innerHTML = "";

    }

}



function goBack() {

    window.close();

}