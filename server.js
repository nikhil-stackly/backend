const express = require("express");
const app = express();

/* ROOT ROUTE */
app.get("/", (req,res)=>{
  res.send("ROOT WORKING 🔥");
});

/* API ROUTE */
app.get("/api",(req,res)=>{
  res.send("API OK 🚀");
});

/* SERVER START */
app.listen(3000, ()=>{
  console.log("Server running on port 3000");
});
