console.log("Node is running");

import {add} from "./math.js"

console.log(add(1,2));

import {users , addUser, updateUser, deleteUser} from "./users.js";

addUser("saged" , "saged@gmail.com")
addUser("ali" , "ali@gmail.com")

updateUser(2 ,{name :"sagedleboss" , email:"sagedleboss@gmail.com"})

deleteUser(3);
console.log(users)