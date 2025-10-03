let records = [];


function addRecord() {
    let description = document.getElementById("description").value.trim();
    let amount = parseFloat(document.getElementById("amount").value);
    let type = document.getElementById("type").value;

    if (description === "" || isNaN(amount) || amount <= 0) {
        alert("Please enter a valid description and amount.");
        return;
    }

    let record = { description, amount, type };
    records.push(record);

    displayRecords();

    document.getElementById("description").value = "";
    document.getElementById("amount").value = "";
}


function displayRecords() {
    let listOfTransactions = "<h2>List of Transactions</h2><br><table border='1'><tr><th>Description</th><th>Amount</th><th>Type</th></tr>";
    let totalIncome = 0;
    let totalExpense = 0;

    records.forEach(record => {
        listOfTransactions += `<tr><td>${record.description}</td><td>${record.amount.toFixed(2)}</td><td>${record.type}</td></tr>`;
        if (record.type === "income") {
            totalIncome += record.amount;
        } else {
            totalExpense += record.amount;
        }
    });

    listOfTransactions += "</table>";
    document.getElementById("listOfTransactionsContainer").innerHTML = listOfTransactions;

    let netBalance = totalIncome - totalExpense;

    
    document.getElementById("totalIncomeContainer").innerText = "Income: " + totalIncome.toFixed(2);
    document.getElementById("totalExpenseContainer").innerText = "Expense: " + totalExpense.toFixed(2);
    document.getElementById("netBalanceContainer").innerText = "Balance: " + netBalance.toFixed(2);

    document.getElementById("netBalanceContainer").style.color = netBalance < 0 ? "red" : "green";
}


function resetRecords() {
    records = [];
    document.getElementById("listOfTransactionsContainer").innerHTML = "<h2>List of Transactions</h2><br>";
    document.getElementById("totalIncomeContainer").innerText = "Income: 0.00";
    document.getElementById("totalExpenseContainer").innerText = "Expense: 0.00";
    document.getElementById("netBalanceContainer").innerText = "Balance: 0.00";
    document.getElementById("netBalanceContainer").style.color = "black";
}


function sortRecords() {
    records.sort((a, b) => a.amount - b.amount);
    displayRecords();
}


function filterRecords() {
    let filterEl = document.getElementById("filterType");
    if (!filterEl) {
        alert("No filter available.");
        return;
    }

    let type = filterEl.value;
    let filteredRecords = records.filter(record => record.type === type || type === "All");

    let listOfTransactions = "<h2>List of Transactions</h2><br><table border='1'><tr><th>Description</th><th>Amount</th><th>Type</th></tr>";
    filteredRecords.forEach(record => {
        listOfTransactions += `<tr><td>${record.description}</td><td>${record.amount.toFixed(2)}</td><td>${record.type}</td></tr>`;
    });
    listOfTransactions += "</table>";
    document.getElementById("listOfTransactionsContainer").innerHTML = listOfTransactions;
}


document.getElementById("addButton").addEventListener("click", addRecord);
