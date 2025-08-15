function checkAnswer() {
    // Identify the correct answer
    const correctAnswer = "4";

    // Retrieve the user's selected radio button (by name="quiz")
    const selected = document.querySelector('input[name="quiz"]:checked');
    const userAnswer = selected ? selected.value : "";

    // Compare and display feedback
    const feedbackEl = document.getElementById("feedback");
    if (userAnswer === correctAnswer) {
        feedbackEl.textContent = "Correct! Well done.";
    } else {
        feedbackEl.textContent = "That's incorrect. Try again!";
    }
}

// Add click event listener to the submit button
document.getElementById("submit-answer").addEventListener("click", checkAnswer);
