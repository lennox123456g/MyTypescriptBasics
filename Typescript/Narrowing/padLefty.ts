//use case
function padLef(padding: number | string, input: string): string {
  if (typeof padding === "number") {
    return " ".repeat(padding) + input;
  }
  return padding + input;
}
console.log(padLef(4, "hello"));
console.log(padLef(">>", "hello")); 
console.log("TEST - If you see this, console.log works!");