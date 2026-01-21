import express from "express";
import {users , addUser, updateUser, deleteUser} from "./users.js";

const app = express();

app.use(express.json());

//test route
app.get("/" , (req , res) => {res.send("API is running")});

//get all users
app.get("/users" , (req , res) => {res.json(users)});

//post create user
app.post("/users" , (req , res) =>
{
    const {name,email} =req.body

    if (!email || !name)
    {
        return res.status(400).json({ message:"name and email required"});
    }

    addUser(name , email);
    res.status(201).json(users)
});

//put update user
app.put("/users/:id" , (req , res) =>
{
    const id = Number(req.params.id);
    updateUser(id , req.body);
    res.json(users);
})

//delete user
app.delete("/users/:id" , (req , res) =>
{
    const id = Number(req.params.id);
    deleteUser(id , req.body);
    res.json(users);
})


app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});



