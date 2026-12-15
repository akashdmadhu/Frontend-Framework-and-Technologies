const fs = require('fs');


fs.writeFileSync('sample.txt', 'Welcome to Node.js');
console.log("File created successfully");

let data = fs.readFileSync('sample.txt', 'utf-8');
console.log(data);


fs.appendFileSync('sample.txt', '\nFile System Module');
console.log("File updated successfully");


console.log(fs.readFileSync('sample.txt', 'utf-8'));


fs.renameSync('sample.txt', 'new.txt');
console.log("File renamed successfully");


fs.unlinkSync('new.txt');
console.log("File deleted successfully");