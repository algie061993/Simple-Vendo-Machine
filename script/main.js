const vendingMachine ={
    balance: 0,
    items: [
        { name: 'Soda', price: 1.5, quantity: 10 },
        { name: 'Chips', price: 1.0, quantity: 5 },
        { name: 'Candy', price: 0.75, quantity: 20 }
    ],

    insertMoney(amount) {
        this.balance += amount;
        console.log(`Inserted $${amount}. Current balance: $${this.balance.toFixed(2)}`);
    },

    buyItem(itemName) {
        const item = this.items.find(i => i.name === itemName);
        if (!item) {
            console.log(`Item ${itemName} not found.`);
            return;
        }
        if (item.quantity <= 0) {
            console.log(`${itemName} is out of stock.`);
            return;
        }
        if (this.balance < item.price) {
            console.log(`Insufficient balance. ${itemName} costs $${item.price}. Current balance: $${this.balance.toFixed(2)}`);
            return;
        }

        this.balance -= item.price;
        item.quantity--;
        console.log(`Purchased ${itemName} for $${item.price}. Remaining balance: $${this.balance.toFixed(2)}. ${item.quantity} left in stock.`);
    },

    refund() {
        console.log(`Refunding $${this.balance.toFixed(2)}.`);
        this.balance = 0;
    }
}

const displayController ={
    balanceEl: document.getElementById("balance-display"),
    statusEl: document.querySelector(".status-message"),
    gridEl: document.getElementById("inventory-grid"),

    init() {
        document.getElementById("add-dollar").addEventListener("click", () => {
            const amount = 1;
            vendingMachine.insertMoney(amount);
            this.updateBalance();
            this.statusEl.textContent = `Inserted $${amount}.`;
        });

        document.getElementById("refund-btn").addEventListener("click", () => {
            vendingMachine.refund();
            this.updateBalance();
            this.statusEl.textContent = "Refunded balance.";
        });

        this.render();
    },

    updateBalance() {
        this.balanceEl.textContent = vendingMachine.balance.toFixed(2);
    },

    render() {
        this.updateBalance();
        this.gridEl.innerHTML = '';
        vendingMachine.items.forEach(item => {
            const itemEl = document.createElement("div");
            itemEl.className = "item";
            itemEl.innerHTML = `
                <h3>${item.name}</h3>
                <p>Price: $${item.price.toFixed(2)}</p>
                <p>Quantity: ${item.quantity}</p>
                <button ${item.quantity <= 0 ? 'disabled' : ''}>Buy</button>
            `;
            itemEl.querySelector("button").addEventListener("click", () => {
                vendingMachine.buyItem(item.name);
                this.updateBalance();
                this.statusEl.textContent = `Purchased ${item.name}.`;
                this.render();
            });
            this.gridEl.appendChild(itemEl);
        });
    }
}

displayController.init();