const fs = require("fs");
const data = "Hello! How are you?";
fs.writeFileSync("sample.txt", data, "utf-8");
const readData = fs.readFileSync("sample.txt", "utf-8");
console.log(readData);
fs.appendFileSync("sample.txt", "It's nice to meet you", "utf-8");
const updatedData = fs.readFileSync("sample.txt", "utf-8");
console.log(updatedData);