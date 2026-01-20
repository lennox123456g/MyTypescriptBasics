// TYPE ALIASES - Simple Explanation
// A type alias is just a NICKNAME for a type
// Instead of writing the same long type over and over, give it a short name!

// ===========================================
// WITHOUT TYPE ALIAS (Repetitive)
// ===========================================
function printCoordBad(pt: { x: number; y: number }) {
    console.log("X: " + pt.x + ", Y: " + pt.y);
}

function distanceFromOriginBad(pt: { x: number; y: number }) {
    return Math.sqrt(pt.x * pt.x + pt.y * pt.y);
}
// Typing { x: number; y: number } over and over is annoying!

// ===========================================
// WITH TYPE ALIAS (Clean & Reusable)
// ===========================================
type Point = {
    x: number;
    y: number;
};

function printCoord(pt: Point) {
    console.log("X: " + pt.x + ", Y: " + pt.y);
}

function distanceFromOrigin(pt: Point) {
    return Math.sqrt(pt.x * pt.x + pt.y * pt.y);
}

printCoord({ x: 100, y: 100 });  // X: 100, Y: 100

// ===========================================
// TYPE ALIAS FOR UNION TYPES
// ===========================================
// Instead of writing "number | string" everywhere:
type ID = number | string;

function printUserId(id: ID) {
    console.log("User ID: " + id);
}

printUserId(123);      // ✅ number works
printUserId("ABC");    // ✅ string works

// ===========================================
// IMPORTANT: Type aliases are just NICKNAMES
// ===========================================
// They don't create a NEW type, just a shorthand for an existing type

type Username = string;
type Email = string;

let user: Username = "john_doe";
let email: Email = "john@example.com";

// Both are just strings, so you can assign them to each other:
user = email;  // ✅ Allowed! Both are really just "string"

// This is like calling your friend "Mike" vs "Michael" 
// - it's the same person, just different names!

// ===========================================
// MORE EXAMPLES
// ===========================================
// Type alias for a complex object
type User = {
    name: string;
    age: number;
    email: string;
};

function greetUser(user: User) {
    console.log(`Hello ${user.name}, you are ${user.age} years old!`);
}

greetUser({ name: "Alice", age: 25, email: "alice@example.com" });

// Type alias for a function type
type GreetFunction = (name: string) => void;

const sayHello: GreetFunction = (name) => {
    console.log(`Hello, ${name}!`);
};

sayHello("Bob");

// ===========================================
// KEY TAKEAWAYS:
// ===========================================
// 1. Type alias = nickname for a type (like a variable name for types)
// 2. Syntax: type MyType = <whatever type you want>
// 3. Use it to avoid repeating complex types
// 4. Aliases don't create NEW types - they're just shortcuts
// 5. Can be used for objects, unions, primitives, functions, anything!




//INTERFACE DECLARATIONS 
//interfaces and type Aliases do the same thing 
//the DIFFERENCE IS THAT 
//Type aliases and interfaces are very similar, and in many cases you can choose between them freely. Almost all features of an interface are available in type, 
//the key distinction is that a type cannot be re-opened to add new properties vs an interface which is always extendable.
interface Point {
    x: number;
    y: number;
}

function printCoord(pt: Point){
    console.log("The coordinate's x value is " + pt.x)
    console.log("The coordinate's y value is " + pt.y)  // Changed "x" to "y"
}

printCoord({x:100, y:100});