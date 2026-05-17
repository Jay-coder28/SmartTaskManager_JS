const express=require("express");
const cors=require("cors");
const app=express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

let tasks=[];

app.get("/api/tasks",(req,res)=>res.json(tasks));

app.post("/api/tasks",(req,res)=>{
 const task={id:Date.now(),text:req.body.text,status:"Pending"};
 tasks.push(task);
 res.json(task);
});

app.put("/api/tasks/:id",(req,res)=>{
 tasks=tasks.map(t=>t.id==req.params.id?{...t,status:req.body.status}:t);
 res.json({message:"Updated"});
});

app.delete("/api/tasks/:id",(req,res)=>{
 tasks=tasks.filter(t=>t.id!=req.params.id);
 res.json({message:"Deleted"});
});

app.listen(5000,()=>console.log("Running on 5000"));
