/* -------------------------
💎 Birthstone Finder
----------------------------
We will refactor the Birthstone Finder app to read birthstone data from a separate JSON file.

We'll practice:
- using a built-in node module called fs, file system
- read data from a file using fs.readFile() method
- practice ES module syntax vs CommonJS syntax, which are both for accessing Node Modules
------------------------- */

//two ways for accessing a Node Module

//old way, CommonJS (the promise is asynchronise)
// const fs = require("fs/promises");

//new way, ES Modules (fs is already built into node which is why from is just "fs")
import fs from "fs/promises";

//commented out once we called the function
// console.log(fs);

//here we are getting user input so we want to create variable for data which is birth months and then we want to use process.argv to take user input and update console accordingly
const month = process.argv[2];

//conditional to SHOW user input
parsedData[month]
  ? console.log(`The birthstone for ${month} is ${parsedData[birthstones]}`)
  : console.log("Invalid month. Please enter valid month.");

//making function that will read birthstone data from data.json file, and get the birthstone for the user-inputted month
//using async given asychronise function given it will take time to get data back
async function getBirthStone() {
  //the readFile method is part of the fs object
  //It takes in 2 parameters:
  //1.) the file we want to read from (data.json) will be a relative file path ../=parent folder ./=current folder
  //the way the file is encoded
  //await should always be used inside async function since it takes time to get data back
  const data = await fs.readFile("./data.json", "utf8");
  console.log("data:", data);
  //we need to parse the json data into javascript so we can actually use it as an object, so we passed in data and made it into a variable
  //this will be string given its not readable yet
  const parsedData = JSON.parse(data);
  //this will be object given its now readable code
  console.log("parsed data:", parsedData);
}

//Call the function: this gave raw data from birthstone warmup
getBirthStone();
