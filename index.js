const express = require('express');
const app = express();
const cors = require('cors');
const port = process.env.PORT || 3000;

app.use(cors());

app.get('/', (req, res) => {
    res.send("Hello World");
})

const users = [
    { id: 1, name: "Atikur", email: "atikur@gmail.com" },
    { id: 2, name: "Rahaman", email: "Rahaman@gmail.com" },
    { id: 3, name: "Shuvo", email: "shuvo@gmail.com" },
    { id: 4, name: "okay", email: "okay@gmail.com" },
]

app.get("/users", (req, res) => {
    res.send(users);
})

app.post("/users",(req,res)=>{
    console.log("Users may be master then can be awesome");
})

app.listen(port, () => {
    console.log(`Users are running on port ${port}`);
})