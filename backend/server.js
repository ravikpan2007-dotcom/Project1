const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

const students = [
    { id: 1, name: "Arun" },
    { id: 2, name: "Kumar" },
    { id: 3, name: "Priya" },
    { id: 4, name: "Rahul" }
];

app.get("/students", (req,res)=>{
    res.json(students);
});

app.get("/students/:id",(req,res)=>{
    const student =
    students.find(
        s => s.id == req.params.id
    );

    res.json(student);
});

app.post("/students",(req,res)=>{
    res.send("Student Added");
});

app.listen(3000,()=>{
    console.log("Server Started");
});