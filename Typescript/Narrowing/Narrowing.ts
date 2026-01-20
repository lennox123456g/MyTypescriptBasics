//lets say we have such a function 
function padLeft(padding:  number | string ,input: string): string{//the string after the ) is a typr annotation for the result 
    throw new Error ("Not implemented yet");
}

//use case
function padLefty(padding: number | string, input: string): string {
  if (typeof padding === "number") {
    return " ".repeat(padding) + input;
  }
  return padding + input;
}
console.log(padLefty(4, "hello"));
console.log(padLefty(">>", "hello")); 
console.log("TEST - If you see this, console.log works!");