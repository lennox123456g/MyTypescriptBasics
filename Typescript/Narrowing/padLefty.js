//use case
function padLef(padding, input) {
    if (typeof padding === "number") {
        return " ".repeat(padding) + input;
    }
    return padding + input;
}
console.log(padLef(4, "hello"));
console.log(padLef(">>", "hello"));
console.log("TEST - If you see this, console.log works!");
