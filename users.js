export let users = 
[
    {id : 1, name :"mehdi", email :"mehdi@gmail.com"}
];

export function addUser(name,email)
{
    const newUser =
    {
        id: users.length + 1,
        name: name,
        email:email
    }

    users.push(newUser)
}



export function deleteUser(id)
{
     const index = users.findIndex(user => user.id === id);

    if (index === -1) 
    {
    console.log("user not found");
    return;
    }

    users.splice(index,1)

}


export function updateUser(id , newData)
{
    const user = users.find(u => u.id === id)

    if(!user)
    {
        console.log("user not found");
        return
    }

    user.name = newData.name || user.name;
    user.email = newData.email || user.email;
}



