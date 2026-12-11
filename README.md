# Simple Vending Machine

A beginner-friendly front-end vending machine built with HTML, CSS, and JavaScript.

## Project overview

The project separates the application into three main files:

- `index.html` - creates the structure of the vending machine.
- `css/styles.css` - controls the appearance and layout.
- `script/main.js` - manages money, inventory, purchases, refunds, and page updates.

## HTML structure

`index.html` contains the main vending machine interface:

- A `.machine` container for the entire application
- A `.display` area for the status message and balance
- An **Insert $1.00** button
- A **Refund** button
- An empty `#inventory-grid` element for dynamically generated product cards

The JavaScript file is loaded after the HTML:

```html
<script src="./script/main.js"></script>
```

Loading the script last ensures that JavaScript can find the HTML elements when the page is initialized.

## JavaScript machine state

The `vendingMachine` object in `script/main.js` stores the application's data:

```javascript
const vendingMachine = {
    balance: 0,
    items: [
        { name: 'Soda', price: 1.5, quantity: 10 },
        { name: 'Chips', price: 1.0, quantity: 5 },
        { name: 'Candy', price: 0.75, quantity: 20 }
    ]
};
```

### `balance`

The `balance` property stores the amount of money currently inserted by the user.

### `items`

The `items` array contains the available products. Each product is an object with:

- `name` - the product name
- `price` - the product price
- `quantity` - the number of units currently available

## JavaScript methods

### `insertMoney(amount)`

Adds money to the machine balance:

```javascript
insertMoney(amount) {
    this.balance += amount;
}
```

Here, `this` refers to the `vendingMachine` object.

### `buyItem(itemName)`

The purchase method uses `.find()` to search the items array for a matching product.

It then validates:

1. Whether the item exists
2. Whether the item is in stock
3. Whether the balance is high enough

If all checks pass, it subtracts the price from the balance and decreases the item's quantity:

```javascript
this.balance -= item.price;
item.quantity--;
```

### `refund()`

The refund method resets the balance to zero.

```javascript
refund() {
    this.balance = 0;
}
```

## Display controller

The `displayController` object connects JavaScript with the visible interface.

It stores references to important DOM elements:

```javascript
balanceEl: document.getElementById("balance-display"),
statusEl: document.querySelector(".status-message"),
gridEl: document.getElementById("inventory-grid")
```

### `init()`

The `init()` method:

- Adds a click listener to the Insert button
- Adds a click listener to the Refund button
- Renders the product cards

It is started at the end of the JavaScript file:

```javascript
displayController.init();
```

### `updateBalance()`

This method copies the vending machine balance to the balance display.

`toFixed(2)` formats the value with two decimal places:

```javascript
this.balanceEl.textContent =
    vendingMachine.balance.toFixed(2);
```

For example, `1` is displayed as `1.00`.

### `render()`

The `render()` method dynamically creates the product cards.

It:

1. Clears the existing inventory grid.
2. Loops through `vendingMachine.items` using `.forEach()`.
3. Creates a new `<div>` for each product.
4. Adds the product name, price, quantity, and Buy button.
5. Disables Buy buttons for out-of-stock items.
6. Attaches a click listener to each Buy button.
7. Adds the product card to `#inventory-grid`.

This demonstrates dynamic DOM creation using:

```javascript
document.createElement("div");
```

## Application flow

1. The browser loads `index.html`.
2. The browser applies styles from `css/styles.css`.
3. `script/main.js` starts `displayController`.
4. The controller adds button listeners.
5. JavaScript dynamically creates the product cards.
6. The user inserts money.
7. JavaScript updates the balance display.
8. The user buys a product.
9. JavaScript validates the purchase.
10. JavaScript updates the balance and quantity.
11. The interface is rendered again.

## Concepts demonstrated

This project teaches:

- JavaScript objects and object methods
- Arrays and objects inside arrays
- `this` in object methods
- Array methods such as `.find()` and `.forEach()`
- Template literals
- DOM element selection
- DOM element creation
- Event listeners
- Arrow functions
- Conditional statements
- Dynamic HTML rendering
- Formatted currency values
- Basic CSS layout and styling
- Separation of application data from interface code

## Possible improvements

### Fix the inventory grid

The CSS defines `.grip`, but the HTML uses `#inventory-grid`. Consider renaming `.grip` to `#inventory-grid` or adding the matching grid layout:

```css
#inventory-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
}
```

### Add a class to Buy buttons

The JavaScript currently creates buttons without the `.item-btn` class. Adding the class allows the existing `.item-btn` CSS rules to apply:

```javascript
<button class="item-btn">Buy</button>
```

### Show accurate purchase messages

`buyItem()` currently only logs errors to the console. It could return `true` or `false` so the page can display a meaningful message for successful purchases, insufficient money, or missing stock.

### Fix text and CSS typos

- Change `begien` to `begin`.
- Change `JS OBject` to `JS Object`.
- Update or use the `.grip` CSS rule consistently.
