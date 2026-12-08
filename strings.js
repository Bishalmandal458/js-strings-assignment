
// Task 1: Store first name, last name and city using const
const firstName = "Bishal";
const lastName = "Mandal";
const city = "Kathmandu";

// Print using concatenation (+)
console.log(firstName + " " + lastName + " lives in " + city + ".");

// Task 2: Print the same sentence using template literal
console.log(`${firstName} ${lastName} lives in ${city}.`);

// Task 3: Find the length of full name
const fullName = firstName + " " + lastName;
console.log("Length of full name:", fullName.length);

// Answer: Yes, the space between first name and last name is counted
// as one character.

// Task 4: Create strings using double quotes, single quotes and backticks
const doubleQuote = "Hello World";
const singleQuote = 'Hello World';
const backtickQuote = `Hello World`;

console.log(typeof doubleQuote);
console.log(typeof singleQuote);
console.log(typeof backtickQuote);

// All three have the data type "string".

// Task 5: String concatenation using +=
let message = "Welcome";
message += " to";
message += " Techspire";

console.log(message);

// Task 6: Predict and print the result of each expression
console.log("10" + 5);       // Output: 105
console.log("10" - 5);       // Output: 5
console.log(Number("10") + 5); // Output: 15

// Explanation: The + operator joins strings when one operand is a string.
// The - operator converts numeric strings into numbers before subtraction.
// Number("10") explicitly converts the string "10" into a number.

// Task 7: Print student information card
const studentName = "Bishal Mandal";
const rollNumber = 21;
const semester = "I";
const college = "Techspire";

console.log(
    `Name: ${studentName} | Roll No: ${rollNumber} | Semester: ${semester} | College: ${college}`
);

// Task 8: Store item name and price, then calculate delivery charge
const itemName = "Notebook";
const price = 150;

console.log(`You bought a ${itemName} for Rs. ${price}`);
console.log(`Price after adding Rs. 20 delivery: Rs. ${price + 20}`);

// Bonus Task: Convert full name into uppercase and lowercase
console.log("Uppercase:", fullName.toUpperCase());
console.log("Lowercase:", fullName.toLowerCase());
