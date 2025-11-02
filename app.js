const express=require("express");


const app=express();

let x=20;
let y=10;

app.get("/calc",(req , res)=>{
    res.send(`${x}+${y}=${x+y}`);
})

app.post("/calc",(req,res)=>{
    res.send(`${x}-${y}=${x-y}`);
})

app.put("/calc",(req, res)=>{
    res.send(`${x}*${y}=${x*y}`);
})

app.delete("/calc", (req,res)=>{
    res.send(`${x}/${y}=${x/y}`);
})

app.listen(3000,()=>{
    console.log("running on port 3000");
})
