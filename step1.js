const fs = require("fs");

function cat(path) {
  fs.readFile(path, (err, data) => {
    if (err) {
      console.error(`Error reading ${path}:`);
      console.error(err);
      return;
    }
    console.log(data.toString());
  });
}

const path = process.argv[2];

cat(path);
