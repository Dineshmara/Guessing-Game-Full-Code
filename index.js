<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Guess The Number</title>

  <link rel="stylesheet" href="https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/css/bootstrap.min.css">

  <style>
    @import url("https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap");

    .bg-container {
      background-color: #246db6;
      height: 100vh;
    }

    .guess-game-img {
      width: 100%;
    }

    .game-description {
      color: #323f4b;
      font-family: "Roboto";
      font-size: 24px;
      font-weight: 500;
      margin-top: 20px;
    }

    .guess-bg-container {
      background-color: #246db6;
      padding-top: 30px;
      padding-bottom: 30px;
    }

    .guess-heading {
      color: white;
      font-family: "Roboto";
      font-size: 34px;
      font-weight: bold;
    }

    .guess-number-image {
      width: 50px;
    }

    .user-input {
      text-align: center;
      color: #1f2933;
      font-family: "Roboto";
      font-size: 30px;
      font-weight: 500;
      width: 300px;
      padding: 10px;
    }

    .game-result {
      color: #ffffff;
      font-family: "Roboto";
      font-size: 24px;
      font-weight: 500;
      padding: 10px;
      margin-top: 15px;
    }

    .check-guess {
      width: 170px;
      border-radius: 5px;
      margin: 20px;
      padding: 10px;
    }
  </style>
</head>

<body>
  <div class="container-fluid bg-container">
    <div class="row bg-white">
      <div class="col-12 col-md-6 m-auto bg-white pt-5 pb-5">
        <img
          class="guess-game-img"
          src="https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/guess-game-img.png"
        />
        <p class="text-center game-description">
          Find out the right number between 1 to 100
        </p>
      </div>
    </div>

    <div class="row">
      <div class="col-12 guess-bg-container text-center">
        <h1 class="guess-heading">
          Guess The Number
          <img
            class="guess-number-image"
            src="https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/guess-number-img.png"
          />
        </h1>

        <input type="text" class="user-input" id="userInput" />

        <div>
          <button class="btn btn-info check-guess" onclick="checkGuess()">
            Check
          </button>
        </div>

        <p class="game-result" id="gameResult"></p>
      </div>
    </div>
  </div>

  <script>
    let gameResult = document.getElementById("gameResult");
    let userInput = document.getElementById("userInput");
    let randomNumber = Math.ceil(Math.random() * 100);

    function checkGuess() {
      let guessedNumber = parseInt(userInput.value);

      if (isNaN(guessedNumber) || guessedNumber < 1 || guessedNumber > 100) {
        gameResult.textContent = "Please enter a valid number between 1 and 100.";
        gameResult.style.backgroundColor = "#1e217c";
        return;
      }

      if (guessedNumber > randomNumber) {
        gameResult.textContent = "Too High! Try Again.";
        gameResult.style.backgroundColor = "#1e217c";
      } 
      else if (guessedNumber < randomNumber) {
        gameResult.textContent = "Too Low! Try Again.";
        gameResult.style.backgroundColor = "#1e217c";
      } 
      else {
        gameResult.textContent = "Congratulations! You got it right.";
        gameResult.style.backgroundColor = "green";
      }
    }
  </script>
</body>
</html>
