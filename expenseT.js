const unorderedList = document.querySelector(".unordered-list");
const inputLable = document.querySelector(".input-lable");

const totalBalance = document.querySelector(".total-b h1");
const totalIncome = document.querySelector(".total-i h1");
const totalExpenses = document.querySelector(".total-e h1");

let transactions =
    JSON.parse(localStorage.getItem("expenseTransactions")) || [];

// Load saved transactions
displaySavedTransactions();
updateSummary();
checkEmptyTransactions();

// Submit Event
inputLable.addEventListener("submit", addToRecentTransaction);

function addToRecentTransaction(e) {
    e.preventDefault();

    const titleVal = document.getElementById("title").value.trim();
    const amountVal = Number(document.getElementById("amount").value);

    const selectedCategory = document.querySelector(
        'input[name="category"]:checked'
    );

    if (!titleVal || amountVal <= 0 || !selectedCategory) {
        alert("Please fill all fields correctly.");
        return;
    }

    const newTransaction = {
        id: Date.now(),
        title: titleVal,
        category: selectedCategory.value,
        amount: amountVal
    };

    transactions.push(newTransaction);

    localStorage.setItem(
        "expenseTransactions",
        JSON.stringify(transactions)
    );

    // Remove empty message before adding first transaction
    checkEmptyTransactions();

    createDomElement(newTransaction);

    updateSummary();

    inputLable.reset();

    // Scroll to newest transaction
    unorderedList.lastElementChild?.scrollIntoView({
        behavior: "smooth",
        block: "end"
    });
}

function updateSummary() {
    let income = 0;
    let expense = 0;

    transactions.forEach(transaction => {
        if (transaction.category === "Income") {
            income += transaction.amount;
        } else {
            expense += transaction.amount;
        }
    });

    totalIncome.innerHTML = `<span>+</span>$${income.toLocaleString("en-US", {
        minimumFractionDigits: 2
    })}`;

    totalExpenses.innerHTML = `<span>-</span>$${expense.toLocaleString("en-US", {
        minimumFractionDigits: 2
    })}`;

    totalBalance.textContent = `$${(income - expense).toLocaleString("en-US", {
        minimumFractionDigits: 2
    })}`;
}

function createDomElement(transaction) {
    const list = document.createElement("li");
    list.dataset.id = transaction.id;

    const leftList = document.createElement("div");
    const rightList = document.createElement("div");

    leftList.className = "left-list";
    rightList.className = "right-list";

    const title = document.createElement("h5");
    title.textContent = transaction.title;

    const category = document.createElement("p");
    category.textContent = "Category: ";

    const categorySpan = document.createElement("span");
    categorySpan.textContent = transaction.category;

    const amount = document.createElement("p");

    if (transaction.category === "Income") {
        categorySpan.style.color = "green";
        amount.style.color = "green";
        amount.textContent = `+$${transaction.amount.toLocaleString("en-US", {
            minimumFractionDigits: 2
        })}`;
    } else {
        categorySpan.style.color = "red";
        amount.style.color = "red";
        amount.textContent = `-$${transaction.amount.toLocaleString("en-US", {
            minimumFractionDigits: 2
        })}`;
    }

    category.appendChild(categorySpan);

    const deleteBtn = document.createElement("span");
    deleteBtn.innerHTML = `<i class="fa-solid fa-trash"></i>`;

    deleteBtn.addEventListener("click", deleteTheList);

    leftList.append(title, category);
    rightList.append(amount, deleteBtn);

    list.append(leftList, rightList);

    unorderedList.appendChild(list);
}

function displaySavedTransactions() {
    unorderedList.innerHTML = "";

    transactions.forEach(transaction => {
        createDomElement(transaction);
    });
}

function deleteTheList(e) {
    const list = e.target.closest("li");

    if (!list) return;

    const transactionId = Number(list.dataset.id);

    transactions = transactions.filter(
        transaction => transaction.id !== transactionId
    );

    localStorage.setItem(
        "expenseTransactions",
        JSON.stringify(transactions)
    );

    list.remove();

    updateSummary();
    checkEmptyTransactions();
}

function checkEmptyTransactions() {
    if (transactions.length === 0) {
        unorderedList.innerHTML = `
            <p class="empty-message">
                💰<br><br>
                No transactions yet.<br>
                Add your first transaction.
            </p>
        `;
    } else {
        const emptyMessage = document.querySelector(".empty-message");
        if (emptyMessage) {
            emptyMessage.remove();
        }
    }
}