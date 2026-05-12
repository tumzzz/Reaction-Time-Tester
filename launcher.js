openGameBtn = document.getElementById("openGameBtn");
saveSettingsBtn = document.getElementById("saveSettingsBtn");
loadSettingsBtn = document.getElementById("loadSettingsBtn");
resetSettingsBtn = document.getElementById("resetSettingsBtn");
instructionsBtn = document.getElementById("instructionsBtn");



openGameBtn.addEventListener("click", function () {

    let playerName = document.getElementById("playerName").value.trim();

    let difficulty = document.getElementById("difficulty").value;

    let rounds = document.getElementById("roundCount").value;


    if (playerName === "") {

        playerName = "Player";

    }


    localStorage.setItem("playerName", playerName);

    localStorage.setItem("difficulty", difficulty);

    localStorage.setItem("rounds", rounds);


    window.open("game.html", "_blank");

});



saveSettingsBtn.addEventListener("click", function () {

    let difficulty = document.getElementById("difficulty").value;

    let rounds = document.getElementById("roundCount").value;


    localStorage.setItem("difficulty", difficulty);

    localStorage.setItem("rounds", rounds);


    alert("Settings have been saved!");

});



loadSettingsBtn.addEventListener("click", function () {

    let difficulty = localStorage.getItem("difficulty");

    let rounds = localStorage.getItem("rounds");


    if (difficulty && rounds) {

        document.getElementById("difficulty").value = difficulty;

        document.getElementById("roundCount").value = rounds;

        alert("Settings have been loaded!");

    }

    else {

        alert("No saved settings were found.");

    }

});



resetSettingsBtn.addEventListener("click", function () {

    if (confirm("Reset all settings?")) {

        document.getElementById("playerName").value = "";

        document.getElementById("difficulty").value = "medium";

        document.getElementById("roundCount").value = "8";


        localStorage.clear();

    }

});



instructionsBtn.addEventListener("click", function () {

    window.open("instructions.html", "_blank");

});