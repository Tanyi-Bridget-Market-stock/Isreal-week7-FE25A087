
// WEEK 8 - DEBUGGING PRACTICE
// Three intentionally planted bugs.

// BUG 1: LOW STOCK
const products = [
    { name: "Sugar", quantity: 5, minQuantity: 5 },
    { name: "Rice", quantity: 2, minQuantity: 5 },
    { name: "Oil", quantity: 20, minQuantity: 5 }
];

function getLowStock(products) {
    debugger;

    return products.filter(
        product => product.quantity <= product.minQuantity
    );
}

// BUG 2: CUSTOMER CREDIT BALANCE
const customer = {
    name: "John",
    balance: 4500
};

function recordCreditSale(customer, amount) {
    debugger;

    // INTENTIONAL BUG: balance is not increased.
    customer.balance += amount;

    return customer.balance;
}

// BUG 3: DAILY PROFIT
const saleItems = [
    { quantity: 2, unitPrice: 1000, unitCost: 700 },
    { quantity: 3, unitPrice: 500, unitCost: 300 }
];

function calculateDailyProfit(items) {
    debugger;

    let profit = 0;

    for (const item of items) {
        // INTENTIONAL BUG: uses selling price.
        profit += item.quantity * (item.unitPrice - item.unitCost);
    }

    return profit;
}

// RUN THE PROGRAM
console.log("\n=== WEEK 8 DEBUGGING PRACTICE ===");

console.log("\n1. Low-stock products:");
console.log(getLowStock(products));

console.log("\n2. Customer balance:");
console.log(recordCreditSale(customer, 2000));

console.log("\n3. Daily profit:");
console.log(calculateDailyProfit(saleItems));
