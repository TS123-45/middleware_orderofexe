const express = require("express");
const app = express();

//corect order
function logger(req, res, next) {
  console.log(`Request URL: ${req.url}`);
  next(); 
}
function auth(req, res, next) {
  if (req.query.token === "123") {
    next(); 
  }
  else {
    res.status(403).send("Forbidden");
  }
}
app.get("/", logger, auth, (req, res) => {
  res.send("Welcome, authenticated user!");
});

//wrong order
app.get("/contact", (req, res) => {
  res.send("this is contact page");
  console.log(req.body);
});
app.use(express.json());//middleware

app.listen(3000, () => console.log("Server running on port 3000"));
