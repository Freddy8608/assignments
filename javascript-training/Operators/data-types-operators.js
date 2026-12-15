//syntax: Variable declaration = data;
//Operators are all about a set of special charaters that are used to perform operations on variables and values.
//1. arithmetic operators are used to perform mathematic operations on variables and values.
//2. assignment operators are used to assign values to variables.
//3. logical operators are used to perform logical operations on variables and values.

//Arithmeic Operators - mathematic operations for variables
//Addition ('+'), Subtraction ('-'), Multiplication ('*'), Division ('/'), Modulus ('%'), Increment ('++'), Decrement ('--').
console.log (10%3); //Modulus operator - returns the remainder of a division operation

let a = 10;
let b = 20;

// a++ - post-incrment operator - increases the value of a variable by 1 after the current operation is performed


console.log(a++); //Increment operator - increases the value of a variable by 1
console.log(a); //10+1 = 11
console.log(++b); //Pre-increment operator - increases the value of a variable by 1 before the current operation is performed
console.log(--b); //Decrement operator - decreases the value of a variable by 1 
console.log(b); //20-1 = 19


// Assignment Operators - used to assign values to variables
//'+=', '-=', '*=', '/=', '%='

let i = 25;
console.log(i); //25
i += 5; //i = i + 5
console.log(i);

i -= 5; //i = i - 5
console.log(i);

i *= 5; //i = i * 5
console.log(i);

i /= 10; //i = i / 10
console.log(i);

i %= 2; //i = i % 2
console.log(i);


//3. Comparison Operators - used to compare two values and return a boolean value (true or false)
//'==', '===', '!=', '!==', '>', '<', '>=', '<='

let x = 10;
let y = '10';
let z = 20; 

console.log(x == y); //true
console.log(x == z); //true
console.log(x === z); //true
console.log(x === y); //false
console.log(x != z); //false
console.log(x !== z); //false
console.log(x > y); //false
console.log(x < y); //true
console.log(x >= z); //true
console.log(x <= z); //true 

//4. Logical Operators - used to perform logical operations on variables and values
//'&&', '||', '!'

let p = 20;
let q = 30;
let r = 40;

console.log(p > q && p < r); //false
console.log(p < q || p > r); //true
console.log(!(p < q && p > r)); //true

//5. ternary operator - used to perform a conditional operation on variables and values

//syntax: let output = condition ? value1 : value2;

let age = 20;
let canVote = (age >= 18) ? "Yes" : "No";
console.log(canVote); //No    

let mage = 16;
let canmVote = (mage >= 18) ? "Yes" : "No";
console.log(canmVote); //No  
