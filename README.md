# 🪙 Coin Change Visualizer

An interactive web application that demonstrates how **Dynamic Programming** solves the Minimum Coin Change problem.

The application calculates the minimum number of coins needed to make a target amount and visualizes the selected coins and the DP table.

## ✨ Features

- Enter custom coin denominations.
- Set a target amount.
- Calculate the minimum number of coins.
- Display the selected coins used to reach the target.
- Visualize the Dynamic Programming table.
- Handle cases where the target amount cannot be formed.
- Simple and responsive user interface.

## 🧠 The Algorithm

This project uses **Bottom-Up Dynamic Programming**.

The algorithm builds a DP array where:

`dp[i]` represents the minimum number of coins needed to make amount `i`.

The recurrence relation is:

\[
dp[i] = \min_{c \in coins,\ c \leq i}(dp[i-c]+1)
\]

**Base case:**

`dp[0] = 0`

If an amount cannot be formed using the available denominations, its value remains infinity internally.

## 🛠️ Technologies Used

- Python
- Flask
- HTML5
- CSS3
- JavaScript
- Dynamic Programming

## 📁 Project Structure

```text
Coin-Change-Visualizer/
│
├── app.py
├── coin_change.py
├── requirements.txt
│
├── templates/
│   └── index.html
│
├── static/
│   ├── style.css
│   └── script.js
│
└── README.md
```

## 🚀 Run Locally

1. Clone the repository:

```bash
git clone https://github.com/Shahdasklany/Coin-change-Visualizer.git
```

2. Navigate to the project directory:

```bash
cd Coin-change-Visualizer
```

3. Install the required dependencies:

```bash
pip install -r requirements.txt
```

4. Run the application:

```bash
python app.py
```

5. Open the local URL displayed in your terminal.

## 🧪 Example

**Input:**
- Coins: `[1, 2, 5]`
- Target Amount: `11`

**Output:**
- Minimum Coins: `3`
- Selected Coins: `[1, 5, 5]`

## 🎓 Academic Project

Developed as a Dynamic Programming course project to demonstrate the Minimum Coin Change problem and its solution using an interactive web application.
