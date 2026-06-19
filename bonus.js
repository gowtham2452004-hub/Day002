// Food Order System

// Customer Name
let customerName = prompt("Enter Customer Name:");

// Menu Prices
const burgerPrice = 120;
const pizzaPrice = 250;
const juicePrice = 80;

// Quantities
let burgerQty = Number(prompt("Enter Burger Quantity:"));
let pizzaQty = Number(prompt("Enter Pizza Quantity:"));
let juiceQty = Number(prompt("Enter Juice Quantity:"));

// Food Items Array
const foodItems = ["Burger", "Pizza", "Juice"];

// Order Object
const order = {
    customer: customerName,
    burgers: burgerQty,
    pizzas: pizzaQty,
    juices: juiceQty
};

// Calculate Item Totals
let burgerTotal = burgerQty * burgerPrice;
let pizzaTotal = pizzaQty * pizzaPrice;
let juiceTotal = juiceQty * juicePrice;

// Total Bill
let totalBill = burgerTotal + pizzaTotal + juiceTotal;

// Discount (10% if bill >= 1000)
let discount = totalBill >= 1000 ? totalBill * 0.10 : 0;

// Final Amount
let finalAmount = totalBill - discount;

// Confirm Order
let orderConfirmed = confirm("Do you want to place the order?");

// Order Status
let orderStatus = orderConfirmed ? "Confirmed" : "Cancelled";

// Payment Status
let paymentStatus =
    orderConfirmed && finalAmount > 0
        ? "Paid"
        : "Not Paid";

// Alert Message
alert(
    orderConfirmed
        ? `Thank You ${customerName}! Your order is confirmed.`
        : "Order Cancelled."
);

// Final Console Output
console.log(`
==============================
       FOOD ORDER SYSTEM
==============================

Customer Name : ${customerName}

Items Ordered : ${foodItems.join(", ")}

Burger Qty    : ${order.burgers}

Pizza Qty     : ${order.pizzas}

Juice Qty     : ${order.juices}

Total Bill    : ₹${totalBill}

Discount      : ₹${discount}

Final Amount  : ₹${finalAmount}

Order Status  : ${orderStatus}

Payment Status: ${paymentStatus}

==============================
`);