/* -------------------------
🍕 Pizza Order Printer 
----------------------------
Make a Node.js app that prints pizza orders to the console.

Check the README.md file for instructions.
------------------------- */

//new way, ES Modules (fs is already built into node which is why from is just "fs")
import fs from "fs/promises";
// console.log(fs);

//user input which will give one order or all depending on whats typed and order number will come after
const userInput = process.argv[2];
const orderNumber = process.argv[3];

//making function that will read pizza order data from data.json file, and get the specific pizza order for the user-inputted order
async function getPizzaOrders() {
  const data = await fs.readFile("./data.json", "utf8");
  //   console.log("data:", data);
  //parse JSON string into JS array
  const parsedData = JSON.parse(data);

  //if statement for that says user input shows getAllOrders show all orders to console using forEach method and if input is for getOneOrder show one order to console. Otherwise show error message
  if (userInput === "getAllOrders") {
    parsedData.forEach((order) => console.log(order));
  } else if (userInput === "getOneOrder" && parsedData[orderNumber]) {
    console.log(parsedData[orderNumber]);
  } else {
    console.log("Order not found. Please enter a valid order number");
  }
}

getPizzaOrders();
