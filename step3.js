const fs = require("fs");
const axios = require("axios");

function handleOutput(text, out) {
  if (out) {
    fs.writeFile(out, text, "utf8", (err) => {
      if (err) {
        console.error(`Couldn't write ${out}:`);
        console.error(err);
        return;
      }
    });
  } else {
    console.log(text);
  }
}

function cat(path, out) {
  fs.readFile(path, "utf8", (err, data) => {
    if (err) {
      console.error(`Error reading ${path}:`);
      console.error(err);
      return;
    }
    handleOutput(data, out);
  });
}

function webCat(url, out) {
  axios
    .get(url)
    .then(function (res) {
      handleOutput(res.data, out);
    })

    .catch(function (error) {
      console.error(`Error fetching ${url}:`);
      console.error(error);
    });
}

let out;
let input;

if (process.argv[2] === "--out") {
  out = process.argv[3];
  input = process.argv[4];
} else {
  input = process.argv[2];
}

if (input.startsWith("http://") || input.startsWith("https://")) {
  webCat(input, out);
} else {
  cat(input, out);
}
