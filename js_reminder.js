
// =================================
// 1. VARIABLES
// =================================

// let = Variable that can change
let username = "John";

// const = Variable that cannot be reassigned
const age = 20;

// var = Older way of creating variables
var score = 100;

// Change a let variable
username = "Sarah";


// =================================
// 2. DATA TYPES
// =================================

let name = "John";        // String (text)
let number = 25;          // Number
let isLoggedIn = true;    // Boolean (true/false)
let empty = null;         // Empty value
let unknown;              // Undefined

// Arrays = Store multiple values
let fruits = ["Apple", "Banana", "Orange"];

// Objects = Store information using properties
let person = {
    name: "John",
    age: 20,
    city: "London"
};


// =================================
// 3. FUNCTIONS
// =================================

// Function = Reusable block of code

function sayHello() {
    console.log("Hello!");
}

// Run the function
sayHello();


// Function with parameters
function greetUser(username) {
    console.log("Hello " + username);
}

greetUser("John");


// Function that returns a value
function addNumbers(a, b) {
    return a + b;
}

let result = addNumbers(5, 10);


// =================================
// 4. IF / ELSE
// =================================

// Checks whether something is true

let score = 75;

if (score >= 50) {

    console.log("You passed!");

} else {

    console.log("You failed!");

}


// Multiple conditions
if (score >= 80) {

    console.log("Excellent!");

} else if (score >= 50) {

    console.log("Passed!");

} else {

    console.log("Failed!");

}


// Comparison operators:
//
// ==   Equal value
// ===  Equal value and type
// !=   Not equal
// !==  Not equal value or type
// >    Greater than
// <    Less than
// >=   Greater than or equal
// <=   Less than or equal


// =================================
// 5. LOOPS
// =================================

// FOR LOOP = Repeats code

for (let i = 0; i < 5; i++) {

    console.log(i);

}

// WHILE LOOP = Repeats while condition is true

let i = 0;

while (i < 5) {

    console.log(i);

    i++;

}


// =================================
// 6. ARRAYS
// =================================

let games = ["Minecraft", "CS2", "Elden Ring"];

// Access first item (starts at 0)
console.log(games[0]);

// Add item
games.push("Fortnite");

// Remove last item
games.pop();

// Number of items
console.log(games.length);

// Loop through array
games.forEach(function(game) {

    console.log(game);

});


// =================================
// 7. DOM MANIPULATION
// =================================

// DOM = Document Object Model
// Allows JavaScript to interact with HTML.

// Select element by ID
const heading = document.getElementById("title");

// Select first matching element
const button = document.querySelector(".myButton");

// Select all matching elements
const paragraphs = document.querySelectorAll("p");

// Change text
heading.textContent = "New Heading";

// Change HTML
heading.innerHTML = "<span>Hello!</span>";

// Change CSS directly
heading.style.color = "red";

// Change background
heading.style.backgroundColor = "black";

// Change class
heading.classList.add("active");

// Remove class
heading.classList.remove("active");

// Toggle class (add/remove)
heading.classList.toggle("active");


// =================================
// 8. EVENTS
// =================================

// Events = Something that happens
// Examples: click, submit, mouseover, keydown.

// Select button
const myButton = document.getElementById("myButton");

// Run code when clicked
myButton.addEventListener("click", function() {

    alert("Button clicked!");

});


// Mouse hover
myButton.addEventListener("mouseover", function() {

    console.log("Mouse is over button");

});


// =================================
// 9. INPUTS
// =================================

// Get information entered by user

const usernameInput = document.getElementById("username");

// Get input value
console.log(usernameInput.value);

// Change input value
usernameInput.value = "John";


// =================================
// 10. FORMS
// =================================

const form = document.getElementById("myForm");

form.addEventListener("submit", function(event) {

    // Prevents page refreshing
    event.preventDefault();

    // Get input value
    const username = usernameInput.value;

    console.log("Username: " + username);

});


// =================================
// 11. CREATE HTML ELEMENTS
// =================================

// Create new paragraph
const paragraph = document.createElement("p");

// Add text
paragraph.textContent = "New paragraph";

// Add it to the page
document.body.appendChild(paragraph);

// Remove element
paragraph.remove();


// =================================
// 12. ARRAYS AND CONDITIONS
// =================================

let users = ["John", "Sarah", "Alex"];

// Check if array contains a name
if (users.includes("John")) {

    console.log("User found!");

}


// =================================
// 13. TIMERS
// =================================

// Run code after 2 seconds
setTimeout(function() {

    console.log("2 seconds passed");

}, 2000);


// Run code every second
const timer = setInterval(function() {

    console.log("Running...");

}, 1000);

// Stop interval
clearInterval(timer);


// =================================
// 14. CONSOLE
// =================================

// Display information in browser console

console.log("Normal message");

console.warn("Warning message");

console.error("Error message");

// Check values
console.log(username);


// =================================
// 15. MATH
// =================================

let randomNumber = Math.random();
// Random number between 0 and 1

let rounded = Math.round(5.6);
// Rounds number

let maximum = Math.max(10, 20, 30);
// Returns highest number

let minimum = Math.min(10, 20, 30);
// Returns lowest number


// =================================
// 16. LOCAL STORAGE
// =================================

// Save information in browser
localStorage.setItem("username", "John");

// Retrieve information
let savedName = localStorage.getItem("username");

// Remove information
localStorage.removeItem("username");

// Remove everything
localStorage.clear();


// =================================
// 17. ARROW FUNCTIONS
// =================================

// Traditional function
function multiply(a, b) {
    return a * b;
}

// Arrow function
const multiplyArrow = (a, b) => {
    return a * b;
};

// Short arrow function
const double = number => number * 2;
