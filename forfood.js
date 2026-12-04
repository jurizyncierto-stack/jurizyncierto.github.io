




window.addEventListener("load", function() {
    console.log("Welcome to FoodWise!");
});




const correctAnswer = document.getElementById("correctAnswer");
const wrongAnswer = document.getElementById("wrongAnswer");
const feedback = document.getElementById("feedback");

if (correctAnswer && wrongAnswer && feedback) {

    correctAnswer.addEventListener("click", function() {
        feedback.textContent =
            "Correct! Planning your meals helps reduce food waste.";

        feedback.style.color = "green";
    });

    wrongAnswer.addEventListener("click", function() {
        feedback.textContent =
            "Not quite! Leftovers can often be used for another meal.";

        feedback.style.color = "red";
    });

}




const tips = [
    "Plan your meals before going grocery shopping.",
    "Store food properly to make it last longer.",
    "Use leftover ingredients to create new meals.",
    "Check your refrigerator before buying more food.",
    "Freeze food that you cannot eat immediately."
];

const tipButton = document.getElementById("tipButton");
const tipDisplay = document.getElementById("tipDisplay");

if (tipButton && tipDisplay) {

    tipButton.addEventListener("click", function() {

        const randomNumber = Math.floor(Math.random() * tips.length);

        tipDisplay.textContent = tips[randomNumber];

    });

}



const topButton = document.getElementById("topButton");

if (topButton) {

    topButton.addEventListener("click", function() {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}
