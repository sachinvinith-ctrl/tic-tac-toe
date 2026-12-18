function gamePlay() {
  const gameBoard = (() => {
    const array = [
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 0],
    ];

    return { array };
  })();

  function checkWinner() {
    const verticalFirstX = gameBoard.array.every((element) => {
      return element[0] === "x";
    });
    const verticalSecondX = gameBoard.array.every((element) => {
      return element[1] === "x";
    });
    const verticalThirdX = gameBoard.array.every((element) => {
      return element[2] === "x";
    });

    const verticalFirstO = gameBoard.array.every((element) => {
      return element[0] === "o";
    });
    const verticalSecondO = gameBoard.array.every((element) => {
      return element[1] === "o";
    });
    const verticalThirdO = gameBoard.array.every((element) => {
      return element[2] === "o";
    });

    const firstRowX = gameBoard.array[0].every((element) => element === "x");
    const secondRowX = gameBoard.array[1].every((element) => element === "x");
    const thirdRowX = gameBoard.array[2].every((element) => element === "x");

    const firstRowO = gameBoard.array[0].every((element) => element === "o");
    const secondRowO = gameBoard.array[1].every((element) => element === "o");
    const thirdRowO = gameBoard.array[2].every((element) => element === "o");

    if (firstRowO || secondRowO || thirdRowO) {
      console.log("o wins");
      gameOver("o wins!");
    } else if (
      gameBoard.array[0][0] === "o" &&
      gameBoard.array[1][1] === "o" &&
      gameBoard.array[2][2] === "o"
    ) {
      console.log("o wins");
      gameOver("o wins!");
    } else if (
      gameBoard.array[0][2] === "o" &&
      gameBoard.array[1][1] === "o" &&
      gameBoard.array[2][0] === "o"
    ) {
      console.log("o wins");
      gameOver("o wins!");
    } else if (verticalFirstO || verticalSecondO || verticalThirdO) {
      console.log("o wins");
      gameOver("o wins!");
    } else if (firstRowX || secondRowX || thirdRowX) {
      console.log("x wins");
      gameOver("x wins");
    } else if (
      gameBoard.array[0][0] === "x" &&
      gameBoard.array[1][1] === "x" &&
      gameBoard.array[2][2] === "x"
    ) {
      console.log("x wins");
      gameOver("x wins");
    } else if (
      gameBoard.array[0][2] === "x" &&
      gameBoard.array[1][1] === "x" &&
      gameBoard.array[2][0] === "x"
    ) {
      console.log("x wins");
      gameOver("x wins");
    } else if (verticalFirstX || verticalSecondX || verticalThirdX) {
      console.log("x wins");
      gameOver("x wins");
    } else if (
      gameBoard.array.every((element) => {
        return element[0] !== 0 && element[1] !== 0 && element[2] !== 0;
      })
    ) {
      console.log("Tie");
      gameOver("Tie");
    }
  }

  let isTheGameOver;

  const gameOver = (winner) => {
    gameBoard.array = [
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 0],
    ];
    isTheGameOver = true;
    const createReplayButton = document.createElement("button");
    createReplayButton.addEventListener("click", () => {
      location.reload();
    });

    createReplayButton.textContent = "Replay";
    const selectBody = document.querySelector("body");
    selectBody.appendChild(createReplayButton);

    const announceWinner = document.createElement("p");
    announceWinner.textContent = winner;
    selectBody.appendChild(announceWinner);
  };

  return function implementMarker(className, playerObject) {
    switch (className) {
      case "element0":
        gameBoard.array[0].splice(0, 1, playerObject.marker);
        checkWinner();
        break;
      case "element1":
        gameBoard.array[0].splice(1, 1, playerObject.marker);
        checkWinner();
        break;
      case "element2":
        gameBoard.array[0].splice(2, 1, playerObject.marker);
        checkWinner();
        break;
      case "element3":
        gameBoard.array[1].splice(0, 1, playerObject.marker);
        checkWinner();
        break;
      case "element4":
        gameBoard.array[1].splice(1, 1, playerObject.marker);
        checkWinner();
        break;
      case "element5":
        gameBoard.array[1].splice(2, 1, playerObject.marker);
        checkWinner();
        break;
      case "element6":
        gameBoard.array[2].splice(0, 1, playerObject.marker);
        checkWinner();
        break;
      case "element7":
        gameBoard.array[2].splice(1, 1, playerObject.marker);
        checkWinner();
        break;
      case "element8":
        gameBoard.array[2].splice(2, 1, playerObject.marker);
        checkWinner();
        break;
    }
  };
}

const controlGame = gamePlay();

function createPlayer(marker) {
  return { marker };
}

const captureMarkers = document.querySelector(".submit-button");
captureMarkers.addEventListener("click", (event) => {
  event.preventDefault();

  const getPlayerOne = document.querySelector("#marker-name-one").value;
  const getPlayerTwo = document.querySelector("#marker-name-two").value;

  if (getPlayerOne !== "x" && getPlayerOne !== "o") {
    alert("Enter a valid marker for player one!");
  } else if (getPlayerTwo !== "x" && getPlayerTwo !== "o") {
    alert("Enter a valid marker for player two!");
  } else if (getPlayerOne === "x" && getPlayerTwo === "x") {
    alert("Two players cannot have the same marker!");
  } else if (getPlayerOne === "o" && getPlayerTwo === "o") {
    alert("Two players cannot have the same marker!");
  } else {
    const getForm = document.querySelector(".form-element");
    const playerOne = createPlayer(getPlayerOne);
    const playerTwo = createPlayer(getPlayerTwo);
    playerOne.marker = getPlayerOne;
    playerTwo.marker = getPlayerTwo;
    getForm.remove();

    const createTicTacToe = document.querySelector(".tic-tac-toe-board");
    const selectBody = document.querySelector("body");
    selectBody.style.justifyContent = "center";
    selectBody.style.alignItems = "center";
    selectBody.style.flexDirection = "column";
    createTicTacToe.style.width = "100px";
    createTicTacToe.style.height = "90px";
    createTicTacToe.style.display = "flex";
    createTicTacToe.style.flexWrap = "wrap";

    for (let i = 0; i < 9; i++) {
      const createDiv = document.createElement("div");
      createDiv.style.width = "30px";
      createDiv.style.height = "30px";
      createDiv.style.border = "1px solid black";
      createDiv.className = `element${i}`;
      createTicTacToe.appendChild(createDiv);
    }

    let counter = 0;
    isTheGameOver = false;
    createTicTacToe.addEventListener("click", (event) => {
      if (event.target.textContent === "" && isTheGameOver === false) {
        counter++;
        if (counter % 2 === 0) {
          controlGame(event.target.className, playerTwo);
          displayMarker(event.target.className, playerTwo.marker);
        } else {
          controlGame(event.target.className, playerOne);
          displayMarker(event.target.className, playerOne.marker);
        }
      } else if (event.target.textContent.length === 1) {
        alert("You cannot enter a marker on an existing one");
      }
    });
  }
});

function displayMarker(className, playerMarker) {
  switch (className) {
    case "element0":
      const getBox0 = document.querySelector(`.${className}`);
      getBox0.textContent = playerMarker;
      break;

    case "element1":
      const getBox1 = document.querySelector(`.${className}`);
      getBox1.textContent = playerMarker;
      break;

    case "element2":
      const getBox2 = document.querySelector(`.${className}`);
      getBox2.textContent = playerMarker;
      break;

    case "element3":
      const getBox3 = document.querySelector(`.${className}`);
      getBox3.textContent = playerMarker;
      break;

    case "element4":
      const getBox4 = document.querySelector(`.${className}`);
      getBox4.textContent = playerMarker;
      break;

    case "element5":
      const getBox5 = document.querySelector(`.${className}`);
      getBox5.textContent = playerMarker;
      break;

    case "element6":
      const getBox6 = document.querySelector(`.${className}`);
      getBox6.textContent = playerMarker;
      break;

    case "element7":
      const getBox7 = document.querySelector(`.${className}`);
      getBox7.textContent = playerMarker;
      break;

    case "element8":
      const getBox8 = document.querySelector(`.${className}`);
      getBox8.textContent = playerMarker;
  }
}
