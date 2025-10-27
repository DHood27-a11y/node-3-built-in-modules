/* -------------------------
💎 Birthstone Finder
----------------------------
Create a program that determines the birthstone for a month inputted by the user. 

Check the README.md file for instructions.
------------------------- */

// birthstone data object
const birthstones = {
  January: "Garnet",
  February: "Amethyst",
  March: "Aquamarine",
  April: "Diamond",
  May: "Emerald",
  June: "Pearl, Alexandrite, or Moonstone",
  July: "Ruby",
  August: "Peridot",
  September: "Sapphire",
  October: "Opal or Tourmaline",
  November: "Topaz or Citrine",
  December: "Tanzanite, Zircon, or Turquoise",
};

//this gets user input (starts at first argument after file name)
const userInput = process.argv[2];

//we want to check to see if user even typed anything, if undefined it will give error message in console
if (userInput === undefined) {
  console.log("Please enter a month");
  //then we want to check if month is valid, if its invalid it will give error message in console
} else if (birthstones[userInput]) {
  console.log(`The birthstone for ${userInput} is ${birthstones[userInput]}`);
} else {
  console.log(`Invalid month. Please enter a valid month.`);
}
