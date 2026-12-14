
// =========================
// 1. Get HTML Elements
// =========================

const coinsInput = document.getElementById("coins");
const amountInput = document.getElementById("amount");

const calculateBtn = document.getElementById("calculate-btn");
const errorMessage = document.getElementById("error-message");

const resultsSection = document.getElementById("results");
const minimumCoins = document.getElementById("minimum-coins");
const selectedCoins = document.getElementById("selected-coins");
const dpTable = document.getElementById("dp-table");


// =========================
// 2. Calculate Button
// =========================

calculateBtn.addEventListener("click", calculateSolution);


async function calculateSolution() {

    errorMessage.textContent = "";
    resultsSection.style.display = "none";

    // Get input values
    const coinsText = coinsInput.value.trim();
    const amountText = amountInput.value.trim();

    // Validate empty inputs
    if (!coinsText || !amountText) {
        showError("Please enter coins and target amount.");
        return;
    }

    // Convert coins into an array
    const coinValues = coinsText.split(",").map(c => c.trim());

    // Check coin values
    if (coinValues.some(c => !/^\d+$/.test(c))) {
        showError("Coins must be positive whole numbers.");
        return;
    }

    const coins = coinValues.map(Number);

    if (coins.some(c => !Number.isSafeInteger(c) || c <= 0)) {
        showError("Coins must be positive whole numbers.");
        return;
    }

    // Check amount
    if (!/^\d+$/.test(amountText)) {
        showError("Please enter a valid whole number.");
        return;
    }

    const amount = Number(amountText);

    if (!Number.isSafeInteger(amount) || amount > 10000) {
        showError("Please enter an amount between 0 and 10000.");
        return;
    }

    // Remove duplicate denominations
    const uniqueCoins = [...new Set(coins)];

    // Show loading state
    calculateBtn.disabled = true;
    calculateBtn.textContent = "Calculating...";

    try {

        // Send data to Flask
        const response = await fetch("/calculate", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                coins: uniqueCoins,
                amount: amount
            })

        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong.");
        }

        // Display results
        resultsSection.style.display = "block";

        if (data.success) {

            displayResult(data);

        } else {

            minimumCoins.textContent = "No solution";
            selectedCoins.textContent = data.message;

            displayDPTable(data.dp_table, amount);

        }

    } catch (error) {

        showError(error.message);

    } finally {

        calculateBtn.disabled = false;
        calculateBtn.textContent = "Calculate Solution";

    }
}


// =========================
// 3. Display Error
// =========================

function showError(message) {

    errorMessage.textContent = message;

}


// =========================
// 4. Display Result
// =========================

function displayResult(data) {

    minimumCoins.textContent = data.minimum_coins;

    selectedCoins.innerHTML = "";

    // Handle zero amount
    if (data.selected_coins.length === 0 ){
        selectedCoins.textContent = "No coins needed";
        displayDPTable(data.dp_table, 0);
        return;
    }

    data.selected_coins.forEach(coin => {

        const coinElement = document.createElement("div");

        coinElement.className = "coin";
        coinElement.textContent = coin;

        selectedCoins.appendChild(coinElement);

    });

    displayDPTable(data.dp_table, data.dp_table.length - 1);

}


// =========================
// 5. Display DP Table
// =========================

function displayDPTable(table, target) {

    dpTable.innerHTML = "";

    table.forEach((value, index) => {

        const cell = document.createElement("div");

        cell.className = "dp-cell";

        // Highlight the target amount
        if (index === target) {
            cell.classList.add("final");
        }

        const indexElement = document.createElement("div");

        indexElement.className = "dp-index";
        indexElement.textContent = index;

        const valueElement = document.createElement("div");

        valueElement.className = "dp-value";

        valueElement.textContent =
            value === null ? "∞" : value;

        cell.appendChild(indexElement);
        cell.appendChild(valueElement);

        dpTable.appendChild(cell);

    });

}
