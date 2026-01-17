let questionRotationInterval = null;
let isStopped = false;

// Fetch a random trivia question
function fetchRandomQuestion() {
    // Prevent fetching if stopped
    if (isStopped) return;

    fetch("https://the-trivia-api.com/api/questions?limit=1")
        .then(response => response.json())
        .then(data => {
            // Extra safety check
            if (isStopped) return;

            const question = data[0].question;
            document.querySelector(".question").textContent = question;
        })
        .catch(() => {
            document.querySelector(".question").textContent =
                "Error loading question";
        });
}

// Start rotating questions
function startQuestionRotation() {
    // Always start fresh
    clearInterval(questionRotationInterval);

    isStopped = false;

    const stopButton = document.querySelector(".stop-button");
    if (stopButton) {
        stopButton.disabled = false;
        stopButton.classList.remove("stopped");
    }

    // Fetch immediately
    fetchRandomQuestion();

    // Fetch every 5 seconds
    questionRotationInterval = setInterval(fetchRandomQuestion, 5000);
}

// Stop question rotation
function stopQuestions() {
    // Prevent double stop
    if (isStopped) return;

    clearInterval(questionRotationInterval);
    questionRotationInterval = null;

    isStopped = true;

    const stopButton = document.querySelector(".stop-button");
    if (stopButton) {
        stopButton.disabled = true;
        stopButton.classList.add("stopped");
    }

    document.querySelector(".question").textContent =
        "Questions stopped.";
}

// DOM ready
document.addEventListener("DOMContentLoaded", function () {
    // Start fetching when page loads
    startQuestionRotation();

    // Stop button listener
    document
        .querySelector(".stop-button")
        .addEventListener("click", stopQuestions);
});
