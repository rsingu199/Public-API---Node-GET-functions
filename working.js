const https = require('https');
const url = "https://jsonplaceholder.typicode.com/todos/1";


function getWithCallback(callback) {
  https.get(url, (res) => {
    let data = "";
    res.on("data", chunk => data += chunk);   
    res.on("end", () => callback(null, JSON.parse(data))); 
  }).on("error", err => callback(err));
}


function getWithPromise() {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = "";
      res.on("data", chunk => data += chunk);
      res.on("end", () => resolve(JSON.parse(data))); 
    }).on("error", err => reject(err)); 
  });
}


async function getWithAsyncAwait() {
  const data = await getWithPromise(); 
  return data;
}


getWithCallback((err, data) => {
  console.log("\nCallback Result:", err || data);
});

getWithPromise().then(data => {
  console.log("\nPromise Result:", data);
});

(async () => {
  console.log("\nAsync/Await Result:", await getWithAsyncAwait());
})();