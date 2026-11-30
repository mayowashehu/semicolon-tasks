const prompt = require('prompt-sync')();

let str = prompt("Enter a string: ");
let result = "";

for (let count = 0; count < str.length; count++) {
    if (count % 2 == 0) {
        result = result + str.charAt(count);
    }
}

console.log("Characters at even indexes: " + result);
