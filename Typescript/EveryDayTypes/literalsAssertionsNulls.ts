// ===========================================
// 1. TYPE ASSERTIONS
// ===========================================
// Type Assertion = Telling TypeScript "Trust me, I know better!"

// Example: TypeScript thinks this is just HTMLElement
const myCanvas1 = document.getElementById("main_canvas");

// But YOU know it's specifically an HTMLCanvasElement
const myCanvas2 = document.getElementById("main_canvas") as HTMLCanvasElement;

// Two ways to write it:
const canvas1 = document.getElementById("main") as HTMLCanvasElement;  // ✅ Preferred
// const canvas2 = <HTMLCanvasElement>document.getElementById("main"); // ❌ Don't use in .tsx files but works as well 

// ⚠️ WARNING: Type assertions don't check anything at runtime!
// If you're wrong, your code will crash!

// ===========================================
// 2. LITERAL TYPES
// ===========================================
// Literal Type = Not just "string" or "number", but a SPECIFIC value

// Regular types (broad):
let name: string = "John";
name = "Jane";  // ✅ Any string works

// Literal types (specific):
let direction: "left" | "right" | "center";
direction = "left";    // ✅ OK
direction = "right";   // ✅ OK
// direction = "top";  // ❌ ERROR - only "left", "right", or "center" allowed!

// Practical example:
function setAlignment(align: "left" | "right" | "center") {
    console.log("Aligning to: " + align);
}

setAlignment("left");     // ✅ OK
setAlignment("center");   // ✅ OK
// setAlignment("top");   // ❌ ERROR

// Number literals work too:
function compare(a: string, b: string): -1 | 0 | 1 {
    return a === b ? 0 : a > b ? 1 : -1;
}

console.log(compare("a", "b"));  // Returns -1, 0, or 1 only

// ===========================================
// 3. LITERAL INFERENCE PROBLEM
// ===========================================
// TypeScript assumes object properties can change

declare function handleRequest(url: string, method: "GET" | "POST"): void;

const req = { url: "https://example.com", method: "GET" };
// TypeScript thinks req.method is type "string" (could change to anything)
// So this causes an error:
// handleRequest(req.url, req.method);  // ❌ ERROR

// SOLUTION 1: Use "as const"
const req2 = { url: "https://example.com", method: "GET" } as const;
handleRequest(req2.url, req2.method);  // ✅ OK - method is literally "GET"

// SOLUTION 2: Assert the specific value
const req3 = { url: "https://example.com", method: "GET" as "GET" };
handleRequest(req3.url, req3.method);  // ✅ OK

// ===========================================
// 4. NULL AND UNDEFINED
// ===========================================
// JavaScript has two "nothing" values: null and undefined

// With strictNullChecks ON (recommended):
function greet(name: string | null) {
    // ❌ ERROR if you don't check:
    // console.log(name.toUpperCase());
    
    // ✅ CORRECT - check first:
    if (name !== null) {
        console.log(name.toUpperCase());
    } else {
        console.log("No name provided");
    }
}

greet("John");  // JOHN
greet(null);    // No name provided

// ===========================================
// 5. NON-NULL ASSERTION OPERATOR (!)
// ===========================================
// The ! operator says "Trust me, this is NOT null/undefined"

function riskyFunction(x?: number | null) {
    // ⚠️ DANGEROUS - no checking!
    console.log(x!.toFixed(2));  // If x is null, this CRASHES!
}

// Only use ! when you're 100% sure the value exists
function safeExample(x?: number | null) {
    if (x !== null && x !== undefined) {
        console.log(x!.toFixed(2));  // Safe - we checked first
    }
}

// ===========================================
// KEY TAKEAWAYS:
// ===========================================
// 1. Type Assertion (as) = "Trust me, I know the type"
// 2. Literal Types = Exact values, not just general types
// 3. Use "as const" for objects with literal values
// 4. Always check for null/undefined with strictNullChecks on
// 5. Avoid ! unless you're absolutely certain the value exists

// ===========================================
// QUICK REFERENCE:
// ===========================================
// Type assertion:     value as Type
// Literal type:       "left" | "right" | "center"
// As const:           { x: 10 } as const
// Null check:         if (x !== null) { ... }
// Non-null assert:    x! (dangerous!)