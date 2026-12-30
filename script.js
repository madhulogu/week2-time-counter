
// Get HTML elements
const clock = document.getElementById("clock");

const date = document.getElementById("date");

const targetDate =
    document.getElementById("targetDate");

const countdown =
    document.getElementById("countdown");


// Function to update current time
function updateClock() {

    const now = new Date();

    // Get hours, minutes and seconds
    let hours = String(now.getHours()).padStart(2, "0");

    let minutes = String(now.getMinutes()).padStart(2, "0");

    let seconds = String(now.getSeconds()).padStart(2, "0");

    // Display current time
    clock.textContent =
        `${hours}:${minutes}:${seconds}`;

    // Display current date
    date.textContent = now.toLocaleDateString(
        "en-IN",
        {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        }
    );
}


// Countdown function
function updateCountdown() {

    // Check date selection
    if (!targetDate.value) {

        countdown.textContent =
            "Select a date to start countdown";

        return;
    }

    // Selected target date
    const target = new Date(targetDate.value);

    // Current date
    const now = new Date();

    // Calculate difference
    const difference = target - now;

    // Check countdown completion
    if (difference <= 0) {

        countdown.textContent =
            "Countdown Finished!";

        return;
    }

    // Convert milliseconds into time
    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    // Display countdown
    countdown.textContent =
        `${days} Days : ${hours} Hours : ` +
        `${minutes} Minutes : ${seconds} Seconds`;
}


// Event listener
targetDate.addEventListener(
    "change",
    updateCountdown
);


// Update everything every second
function updateDisplay() {

    updateClock();

    updateCountdown();

}


// Start updating
updateDisplay();

setInterval(updateDisplay, 1000);
