const fs = require("fs");
const data1 = "FSD FSD";
fs.writeFile("sample1.txt", data1, "utf-8", (error) => {
  if (error) {
    return console.log(error);
  }
  console.log("Data written successfully");

  fs.readFile("sample1.txt", "utf-8", (error, readData) => {
    if (error) {
      return console.log(error);
    }
    console.log(readData);
  });
});