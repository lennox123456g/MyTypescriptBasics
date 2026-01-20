
 
//That’s what a static type-checker like TypeScript does. 
//Static type systems describe the shapes and behaviors of what our values will be when we run our programs.
//A type-checker like TypeScript uses that information and tells us when things might be going off the rails.


//STRICTNESS USING FLAGS 
//The strict flag in the CLI, or "strict": true in a tsconfig.json toggles them all on simultaneously, 
//but we can opt out of them individually.
// The two biggest ones you should know about are noImplicitAny and strictNullChecks.

//noImplicitAny
//What it means:
//TypeScript forces you to specify types instead of allowing it to assume any (which means "anything goes").

//Example:
// Without noImplicitAny - This is okay (but bad practice)
function addLoose(a, b) {  // TypeScript assumes 'any' type
    return a + b;
}

// With noImplicitAny - You MUST specify types
function addStrict(a: number, b: number) {  // Now you must be explicit
    return a + b;
}

//Why it matters: It catches bugs early. Without types, you might accidentally add a number and a string, causing weird results.

console.log(addLoose(5, 10));        // 15
console.log(addLoose(5, "10"));      // "510" - Oops! String concatenation
console.log(addStrict(5, 10));       // 15
// console.log(addStrict(5, "10")); // Error: Argument of type 'string' is not assignable to parameter of type 'number'


//strictNullChecks
//What it means:
//Forces you to handle cases where something might be null or undefined.

//Example:
// Without strictNullChecks - This compiles fine (but dangerous)
// let userName: string = null;  // Allowed in loose mode, but can cause crashes

// With strictNullChecks - You must handle null explicitly
let userName: string | null = null;  // Must explicitly allow null

// Unsafe - would crash if userName is null
// console.log(userName.toUpperCase()); 

// Safe - check first!
if (userName !== null) {
    console.log(userName.toUpperCase());  // Safe!
} else {
    console.log("No username provided");
}

//Why it matters: Prevents the famous "cannot read property of null" errors that crash programs.


//SUMMARY:
//noImplicitAny = "Don't be lazy, tell me the types!"
//strictNullChecks = "Don't forget to check if something is null before using it!"