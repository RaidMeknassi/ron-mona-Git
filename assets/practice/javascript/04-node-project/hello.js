const chalk = require("chalk");
const fs = require("fs");

fs.writeFileSync("notes.txt", "My first file");
console.log(fs.readFileSync("notes.txt", "utf8"));
console.log(chalk.green("Success"));
