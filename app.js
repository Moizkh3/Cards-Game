// DOM methods 

// Childnotes and children

//TASK 

// game 
//Flip Card Game
// Three fliped cards
// Showing the back of the game through images
// Click on a card to see the front side
// Generate a random number between 1-3 
// user number matches the generated number and the king number
// you won or you lose


// const cards = document.querySelectorAll('.container img');

// const winningCard = Math.floor(Math.random() * 3) + 1; // 1,2,3
// console.log("Winning card:", winningCard);

let card1 = document.getElementById('img1');
let card2 = document.getElementById('img2');
let card3 = document.getElementById('img3');
let isFlipped = false
function flip(userNumber) {
    if (!isFlipped) {

        let kingNumber = Math.ceil(Math.random() * 3);

        if (kingNumber === 1) {

            card1.src = "./images/KingCard.jpg";
            card2.src = "./images/JokerCard.jpg";
            card3.src = "./images/JokerCard.jpg";
        }

        else if (kingNumber === 2) {

            card1.src = "./images/JokerCard.jpg";
            card2.src = "./images/KingCard.jpg";
            card3.src = "./images/JokerCard.jpg";
        }

        else if (kingNumber === 3) {

            card1.src = "./images/JokerCard.jpg";
            card2.src = "./images/JokerCard.jpg";
            card3.src = "./images/KingCard.jpg";
        }

        isFlipped = true;

        if (userNumber === kingNumber) {
            alert("You won")
        }
        else {
            alert("You lost")
        }
    }

}

function reset() {

    card1.src = "./images/Backsideofcard.jpg";
    card2.src = "./images/Backsideofcard.jpg";
    card3.src = "./images/Backsideofcard.jpg";
    isFlipped = false
}

//task add account balance system and bidding system in to it


