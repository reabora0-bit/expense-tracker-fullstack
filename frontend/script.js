const BASE_URL = "http://localhost:8082/api";

async function registerUser() {
  const fullName = document.getElementById("registerFullName").value;
  const email = document.getElementById("registerEmail").value;
  const password = document.getElementById("registerPassword").value;

  try {
    const response = await fetch(`${BASE_URL}/users/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        fullName: fullName,
        email: email,
        password: password
      })
    });

    const data = await response.json();
    document.getElementById("responseBox").textContent =
      JSON.stringify(data, null, 2);
  } catch (error) {
    document.getElementById("responseBox").textContent =
      "Register error: " + error.message;
  }
}

async function loginUser() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  try {
    const response = await fetch(`${BASE_URL}/users/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: email,
        password: password
      })
    });

    const data = await response.json();
    document.getElementById("responseBox").textContent =
      JSON.stringify(data, null, 2);
  } catch (error) {
    document.getElementById("responseBox").textContent =
      "Login error: " + error.message;
  }
}

async function addTransaction() {
  const userId = parseInt(document.getElementById("userId").value);
  const transactionType = document.getElementById("transactionType").value;
  const amount = parseFloat(document.getElementById("amount").value);
  const category = document.getElementById("category").value;
  const description = document.getElementById("description").value;
  const date = document.getElementById("date").value;

  try {
    const response = await fetch(`${BASE_URL}/transactions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        userId: userId,
        transactionType: transactionType,
        amount: amount,
        category: category,
        description: description,
        date: date
      })
    });

    const data = await response.json();
    document.getElementById("responseBox").textContent =
      JSON.stringify(data, null, 2);
  } catch (error) {
    document.getElementById("responseBox").textContent =
      "Transaction error: " + error.message;
  }
}

async function getBalance() {
  const userId = document.getElementById("balanceUserId").value;

  try {
    const response = await fetch(`${BASE_URL}/transactions/balance/${userId}`);
    const data = await response.text();

    document.getElementById("balanceResult").textContent =
      "Balance: " + data;
  } catch (error) {
    document.getElementById("balanceResult").textContent =
      "Balance error: " + error.message;
  }
}

async function getTransactions() {
  const userId = document.getElementById("transactionsUserId").value;

  try {
    const response = await fetch(`${BASE_URL}/transactions/user/${userId}`);
    const data = await response.json();

    document.getElementById("transactionsResult").textContent =
      JSON.stringify(data, null, 2);
  } catch (error) {
    document.getElementById("transactionsResult").textContent =
      "Transactions error: " + error.message;
  }
}