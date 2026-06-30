// Sample paragraphs array for testing
const paragraphs = [
    "The art of programming is the art of organizing complexity, of mastering multitude and avoiding unmanageable chaos.",
    "A journey of a thousand miles begins with a single step. Focus on the layout first, then build the dynamic architecture.",
    "JavaScript is a high-level, often just-in-time compiled language that conforms to the ECMAScript specification.",
    "Success is not final, failure is not fatal: it is the courage to continue that counts in the long run of clean code structures."
];

// Select Elements
const textDisplay = document.getElementById("text-display");
const textInput = document.getElementById("text-input");
const timerEl = document.getElementById("timer");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const resetBtn = document.getElementById("reset-btn");

// Global Game Variables State
let startTime = null;
let timerInterval = null;
let totalErrors = 0;
let isPlaying = false;

// 1. Initialize Game with a Random Paragraph split into Spans
function loadParagraph() {
    textDisplay.innerHTML = "";
    textInput.value = "";
    clearInterval(timerInterval);
    
    startTime = null;
    timerInterval = null;
    totalErrors = 0;
    isPlaying = false;
    
    timerEl.textContent = "0s";
    wpmEl.textContent = "0";
    accuracyEl.textContent = "100%";
    textInput.disabled = false;

    // Pick random index
    const randIndex = Math.floor(Math.random() * paragraphs.length);
    const selectedText = paragraphs[randIndex];

    // Convert string to array of span elements
    selectedText.split("").forEach((char) => {
        const span = document.createElement("span");
        span.textContent = char;
        textDisplay.appendChild(span);
    });

    // Highlight the very first letter to get ready
    textDisplay.children[0].classList.add("char-current");
}

// 2. Real-Time Tracking Loop
function handleTypingInput() {
    const spanElements = textDisplay.querySelectorAll("span");
    const userValue = textInput.value;

    // A. Start the timer on the very first character typed
    if (!isPlaying && userValue.length > 0) {
        isPlaying = true;
        startTime = Date.now();
        timerInterval = setInterval(updateTimerAndStats, 1000);
    }

    totalErrors = 0;

    // B. Run Character String Matching Verification Loop
    spanElements.forEach((span, index) => {
        const userChar = userValue[index];

        // Clean out old active cursor styling states
        span.className = "";

        if (userChar == null) {
            // Case 1: User hasn't typed this far yet
            if (index === userValue.length) {
                span.classList.add("char-current"); // Put simulated cursor here
            }
        } else if (userChar === span.textContent) {
            // Case 2: Exact character match
            span.classList.add("char-correct");
        } else {
            // Case 3: Character mismatch typo error
            span.classList.add("char-incorrect");
            totalErrors++;
        }
    });

    // C. Calculate Live Accuracy State
    if (userValue.length > 0) {
        const correctChars = userValue.length - totalErrors;
        const accuracyPct = Math.round((correctChars / userValue.length) * 100);
        accuracyEl.textContent = `${Math.max(0, accuracyPct)}%`;
    }

    // D. End Game Checks (When user matches full length)
    if (userValue.length >= spanElements.length) {
        clearInterval(timerInterval);
        textInput.disabled = true; // Lock typing input
        updateTimerAndStats(); // Final calculation call
    }
}

// 3. Math calculation logic for tracking WPM metrics
function updateTimerAndStats() {
    if (!startTime) return;

    // Time calculations
    const elapsedSeconds = Math.floor((Date.now() - startTime) / 1000);
    timerEl.textContent = `${elapsedSeconds}s`;

    const typedLength = textInput.value.length;
    
    if (elapsedSeconds > 0 && typedLength > 0) {
        // Standard WPM convention counts 5 characters as 1 average standard "word"
        const standardWordsTyped = typedLength / 5;
        const elapsedMinutes = elapsedSeconds / 60;
        const rawWpm = Math.round(standardWordsTyped / elapsedMinutes);
        
        wpmEl.textContent = Math.max(0, rawWpm);
    }
}

// Event Listeners Configuration
textInput.addEventListener("input", handleTypingInput);
resetBtn.addEventListener("click", loadParagraph);

// Run initialization code script on layout launch
loadParagraph();