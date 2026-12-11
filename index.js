import express from "express";
const app = express();
const port = process.env.PORT || 3000;
app.get("/" , (req , res) =>{
  res.send("HELLO, WORLD !!!!!");
  console.log(req.rawHeaders);
})

app.get("/about" , (req , res) =>{
  res.send("i am developer !!!!!")
} )

app.listen(port, ()=>{
  console.log("server is runing")
});