let firstHeading = document.querySelector(".firstHeading");
let firstInput = document.querySelector(".firstInput");
let firstBtn = document.querySelector(".firstBtn");
let box1 = document.querySelector(".box1");
let firstError = document.querySelector(".firstError");

let secondHeading = document.querySelector(".secondHeading");
let secondInput = document.querySelector(".secondInput");
let secondBtn = document.querySelector(".secondBtn");
let box2 = document.querySelector(".box2");
let secondError = document.querySelector(".secondError");

let thirdHeading = document.querySelector(".thirdHeading");
let thirdInput = document.querySelector(".thirdInput");
let thirdBtn = document.querySelector(".thirdBtn");
let box3 = document.querySelector(".box3");
let thirdError = document.querySelector(".thirdError");

let fourthHeading = document.querySelector(".fourthHeading");
let fourthInput = document.querySelector(".fourthInput");
let fourthBtn = document.querySelector(".fourthBtn");
let box4 = document.querySelector(".box4");
let fourthError = document.querySelector(".fourthError");

let box5 = document.querySelector(".box5");
let winnerHeading = document.querySelector(".winnerHeading");
let winnerMessage = document.querySelector(".winnerMessage");
let fifthBtn = document.querySelector(".fifthBtn");
let fifthError = document.querySelector(".fifthError");

firstBtn.addEventListener("click", function() {
    if (firstInput.value === "") {
        firstError.innerHTML = "Please enter your name to continue.";
        return;
    }
    let firstPlayer = firstInput.value
    box1.classList.add("hidden");
    box2.classList.remove("hidden");
    secondHeading.innerHTML = "Welcome Player One " + firstPlayer + " to the game! Please enter your number.";
});

secondBtn.addEventListener("click", function() {
    if (secondInput.value === "") {
        secondError.innerHTML = "Please enter your number to continue.";
    } else {
        if (secondInput.value < 1 || secondInput.value > 10) {
            secondError.innerHTML = "Please enter a valid number 1 To 10.";
        } else {
            let secondPlayer = thirdInput.value;
            box2.classList.add("hidden");
            box3.classList.remove("hidden");
            thirdHeading.innerHTML = "Player Two " + secondPlayer + " Please enter your name.";
        }
    }
});


thirdBtn.addEventListener("click", function() {
    if (thirdInput.value === "") {
        thirdError.innerHTML = "Please enter your name to continue.";
        return;
    }
        box3.classList.add("hidden");
        box4.classList.remove("hidden");
        fourthHeading.innerHTML = "Welcome Player Two " + thirdInput.value + " to the game! Please enter your number.";
    
});



let chance = 5; 



fourthBtn.addEventListener("click", function() {
    if (fourthInput.value === "") {
        fourthError.innerHTML = "Please enter your number to continue.";
    } else if (fourthInput.value < 1 || fourthInput.value > 10) {
        fourthError.innerHTML = "Please enter a valid number 1 To 10.";
    } else {
        let firstPlayerNumber = parseInt(secondInput.value);
        let secondPlayerGuess = parseInt(fourthInput.value);

        if (secondPlayerGuess === firstPlayerNumber) {
            // Player Two guessed correctly
            box4.classList.add("hidden");
            box5.classList.remove("hidden");
            document.querySelector(".winnerHeading").innerHTML = "🎉 Winner!";
            document.querySelector(".winnerMessage").innerHTML = "Player Two guessed correctly!";
        } else {
            chance--;
            if (chance > 0) {
                fourthError.innerHTML = "Wrong guess! Remaining chances: " + chance;
            } else {
                // Player One wins because Player Two ran out of chances
                box4.classList.add("hidden");
                box5.classList.remove("hidden");
                document.querySelector(".winnerHeading").innerHTML = "🏆 Winner!";
                document.querySelector(".winnerMessage").innerHTML = "Player One wins! Player Two ran out of chances.";
            }
        }
    }
});
