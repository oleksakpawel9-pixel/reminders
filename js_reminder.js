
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

// =================================
// 18. APIs
// =================================

// API = Application Programming Interface
//
// Allows different applications to communicate.
//
// Example:
// Your website requests information from a server.
// The server sends information back to your website.


// =================================
// 19. FETCH API
// =================================

// fetch() = Sends a request to an API.

// GET REQUEST
// GET = Retrieves information.

fetch("https://jsonplaceholder.typicode.com/posts/1")

    .then(response => {

        // Check if request was successful
        if (!response.ok) {
            throw new Error("Request failed");
        }

        // Convert response into JSON
        return response.json();

    })

    .then(data => {

        // Display received information
        console.log(data);

    })

    .catch(error => {

        // Handle errors
        console.error("Error:", error);

    });


// =================================
// 20. ASYNC / AWAIT
// =================================

// Another way of writing fetch requests.
// async = Allows function to use await.
// await = Waits for a promise to finish.

async function getApiData() {

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts/1"
        );

        if (!response.ok) {
            throw new Error("Failed to retrieve data");
        }

        const data = await response.json();

        console.log(data);

    } catch (error) {

        console.error("Error:", error);

    }

}


// =================================
// 21. DISPLAY API DATA IN HTML
// =================================

const getApiButton = document.getElementById("getApiButton");

getApiButton.addEventListener("click", async function() {

    const result = document.getElementById("apiResult");

    result.textContent = "Loading...";

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts/1"
        );

        if (!response.ok) {
            throw new Error("API request failed");
        }

        const data = await response.json();

        // Display API information
        result.innerHTML = `
            <h3>${data.title}</h3>
            <p>${data.body}</p>
        `;

    } catch (error) {

        result.textContent = "Could not load API data.";

        console.error(error);

    }

});


// =================================
// 22. POST REQUEST
// =================================

// POST = Sends information to an API.

async function sendApiData(username) {

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts",
            {
                method: "POST",

                // Tell API we are sending JSON
                headers: {
                    "Content-Type": "application/json"
                },

                // Convert JavaScript object into JSON
                body: JSON.stringify({
                    username: username,
                    title: "Example post",
                    body: "Hello from my website"
                })
            }
        );

        if (!response.ok) {
            throw new Error("Failed to send data");
        }

        const data = await response.json();

        console.log("Sent successfully:", data);

        return data;

    } catch (error) {

        console.error("POST error:", error);

    }

}


// Connect POST button
const postApiButton = document.getElementById("postApiButton");

postApiButton.addEventListener("click", async function() {

    const username = document.getElementById("apiUsername").value;

    const result = document.getElementById("postResult");

    if (!username.trim()) {
        result.textContent = "Please enter a username.";
        return;
    }

    result.textContent = "Sending...";

    const data = await sendApiData(username);

    if (data) {
        result.textContent = "Data sent! ID: " + data.id;
    } else {
        result.textContent = "Something went wrong.";
    }

});


// =================================
// 23. JSON
// =================================

// JSON = JavaScript Object Notation.
//
// Used to exchange information between applications.

// Example JSON:
const exampleData = {
    "name": "John",
    "age": 20,
    "city": "London"
};

// Access JSON values
console.log(exampleData.name);
console.log(exampleData.age);


// Convert JavaScript object into JSON string
const jsonString = JSON.stringify(exampleData);

// Convert JSON string into JavaScript object
const convertedData = JSON.parse(jsonString);


// =================================
// 24. API HEADERS
// =================================

// Headers provide additional information
// about an API request.

const headersExample = {
    "Content-Type": "application/json",
    "Authorization": "Bearer YOUR_TOKEN"
};


// =================================
// 25. API REQUEST METHODS
// =================================

// GET    = Retrieve data
// POST   = Create/send data
// PUT    = Replace existing data
// PATCH  = Update part of existing data
// DELETE = Remove data


// =================================
// 26. API STATUS CODES
// =================================

// 200 = OK / successful
// 201 = Created
// 400 = Bad request
// 401 = Unauthorized
// 403 = Forbidden
// 404 = Not found
// 500 = Internal server error
