//základní proměnné
var totalScore, roundScore, activePlayer, dice, playGame;

newStart();

// vynulování hry při resetování nebo zmáčknutí btn Nová hra
function newStart() {
  totalScore = [0, 0];
  roundScore = 0;
  activePlayer = 0;
  playGame = true;

  //vynulování
  document.getElementById("totalScorePlayer-0").textContent = 0;
  document.getElementById("totalScorePlayer-1").textContent = 0;
  document.getElementById("currentScore-0").textContent = 0;
  document.getElementById("currentScore-1").textContent = 0;

  // skrytí kostky
  document.querySelector(".diceImage").style.display = "none";

  //texty do původního stavu
  document.querySelector("#name-0").textContent = "Skóre 1. hráče";
  document.querySelector("#name-1").textContent = "Skóre 2. hráče";

  //vrátíme zvýraznění hráče k prvnímu a u druhého odstraníme
  document.querySelector(".totalScore0").classList.add("active");
  document.querySelector(".totalScore1").classList.remove("active");
}

//kliknutí na hodit kostkou
document.querySelector(".rollDice").addEventListener("click", function () {
  if (playGame) {
    //generujeme náhodné číslo 1 - 6
    var dice = Math.ceil(Math.random() * 6);

    //zobrazit správný obrázek kostky
    var diceElement = document.querySelector(".diceImage");
    diceElement.style.display = "block";
    console.log((diceElement.src = "images/" + dice + ".png"));
    //načítání plus sčítání čísel
    if (dice !== 1) {
      roundScore = roundScore + dice;
      document.getElementById("currentScore-" + activePlayer).textContent =
        roundScore;
    } else {
      //bude hrát další hráč
      nextPlayer();
    }
  }
});

//přepínání hráčů
function nextPlayer() {
  if (activePlayer === 0) {
    activePlayer = 1;
  } else {
    activePlayer = 0;
  }

  roundScore = 0;

  document.getElementById("currentScore-0").textContent = 0;
  document.getElementById("currentScore-1").textContent = 0;

  //při padnutí 1 skryje se kostka a hraje druhý hráč
  document.querySelector(".diceImage").style.display = "none";

  //toggle = automatický přepínač remove/add
  document.querySelector(".totalScore0").classList.toggle("active");
  document.querySelector(".totalScore1").classList.toggle("active");
}

//tlačitko podržet scóre
document.querySelector(".holdScore").addEventListener("click", function () {
  if (playGame) {
    totalScore[activePlayer] = totalScore[activePlayer] + roundScore;

    document.querySelector("#totalScorePlayer-" + activePlayer).textContent =
      totalScore[activePlayer];

    if (totalScore[activePlayer] >= 100) {
      document.querySelector("#name-" + activePlayer).textContent = "Vítěz";
      document.querySelector(".diceImage").style.display = "none";
      playGame = false;
    } else {
      nextPlayer();
    }
  }
});

//navázání na tlacitko Nová hra
document.querySelector(".newGame").addEventListener("click", newStart);
