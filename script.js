
const quotations = JSON.parse(localStorage.getItem("quotations")) || [];

const quoteForm = document.getElementById("quoteForm");
const quoteList = document.getElementById("quoteList");
const emptyMessage = document.getElementById("emptyMessage");

function updateDashboard() {
    const total = quotations.length;

    const pending = quotations.filter(
        quote => quote.status === "Pending"
    ).length;

    const accepted = quotations.filter(
        quote => quote.status === "Accepted"
    ).length;

    document.getElementById("totalQuotes").textContent = total;
    document.getElementById("pendingQuotes").textContent = pending;
    document.getElementById("acceptedQuotes").textContent = accepted;

    quoteList.innerHTML = "";

    emptyMessage.style.display = total === 0 ? "block" : "none";

    quotations.forEach(quote => {
        const row = document.createElement("tr");

        const customerCell = document.createElement("td");
        customerCell.textContent = quote.customer;
const descriptionText = document.createElement(“div”);
        descriptionText.textContent = quote.description || “”;
        descriptionText.className = “muted”;
        customerCell.appendChild(descriptionText);
        const amountCell = document.createElement("td");
        amountCell.textContent = quote.amount.toLocaleString(
            "en-MY",
            {
                style: "currency",
                currency: "MYR"
            }
        );

        const statusCell = document.createElement("td");
        const statusLabel = document.createElement("span");

        statusLabel.className = "status";
        statusLabel.textContent = quote.status;

        statusCell.appendChild(statusLabel);
        if (quote.status === "Pending") {
            const acceptButton = document.createElement("button");
            acceptButton.textContent = "Accept";
            acceptButton.className = "accept-button";

            acceptButton.addEventListener("click", function() {
                quote.status = "Accepted";
                localStorage.setItem("quotations", JSON.stringify(quotations));
                updateDashboard();
            });

            statusCell.appendChild(acceptButton);
        }
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";

        deleteButton.addEventListener("click", function() {
            if (confirm("Delete this quotation?")) {
                quotations.splice(quotations.indexOf(quote), 1);
                localStorage.setItem("quotations", JSON.stringify(quotations));
                updateDashboard();
            }
        });

        statusCell.appendChild(deleteButton);
        row.appendChild(customerCell);
        row.appendChild(amountCell);
        row.appendChild(statusCell);

        quoteList.appendChild(row);
    });
}

quoteForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const customer = document.getElementById("customer").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const description = document.getElementById("description").value.trim();
    if (!customer || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid customer name and amount.");
        return;
    }

    quotations.push({
        customer: customer,
        description: description,
        amount: amount,
        status: "Pending"
    });
    localStorage.setItem("quotations", JSON.stringify(quotations));
    quoteForm.reset();
    updateDashboard();
});

updateDashboard();
