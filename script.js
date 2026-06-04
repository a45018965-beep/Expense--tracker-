let transactions = [];

function addTransaction() {

    const amountInput = document.getElementById("amount");
    const typeInput = document.getElementById("type");

    const amount = Number(amountInput.value);
    const type = typeInput.value;

    if (amount <= 0 || isNaN(amount)) {
        alert("Enter a valid amount");
        return;
    }

    transactions.push({
        type: type,
        amount: amount
    });

    amountInput.value = "";

    render();
}

function render() {

    let income = 0;
    let expense = 0;

    const history = document.getElementById("history");
    history.innerHTML = "";

    transactions.forEach((item, index) => {

        if (item.type === "income") {
            income += item.amount;
        } else {
            expense += item.amount;
        }

        history.innerHTML += `
            <tr>
                <td>${item.type}</td>
                <td>₹${item.amount}</td>
                <td>
                    <button class="edit-btn" onclick="editTransaction(${index})">
                        Edit
                    </button>

                    <button class="delete-btn" onclick="deleteTransaction(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });

    document.getElementById("income").textContent = "₹" + income;
    document.getElementById("expense").textContent = "₹" + expense;
    document.getElementById("balance").textContent = "₹" + (income - expense);
}

function deleteTransaction(index) {
    transactions.splice(index, 1);
    render();
}

function editTransaction(index) {

    const newAmount = prompt(
        "Enter new amount",
        transactions[index].amount
    );

    if (newAmount === null) {
        return;
    }

    const amount = Number(newAmount);

    if (amount <= 0 || isNaN(amount)) {
        alert("Invalid amount");
        return;
    }

    transactions[index].amount = amount;

    render();
}
