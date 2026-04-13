const fs = require("fs");
const axios = require("axios");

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

if (path.startsWith("http")) {
  webCat(path);
} else {
  cat(path);
}

function webCat(url) {
  axios
    .get(url)
    .then(function (res) {
      console.log(res.data);
    })

    .catch(function (error) {
      console.error(`Error fetching ${url}:`);
      console.error(error);
    });
}
