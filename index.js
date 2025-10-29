const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/',(req,res)=>{
    res.send('server is running.....')
})

const user = [
    {id: 1,name: "arif", email: 'arif@gmail.com'},
    {id: 2,name: "billah", email: 'billah@gmail.com'},
    {id: 3,name: "mubin", email: 'mubin@gmail.com'},
]


app.get('/user',(req,res)=>{
    res.send(user);
})


app.post('/user',(req,res)=>{
    console.log('post method called',req.body);
    const newUser = req.body;
    newUser.id = user.length + 1;
    user.push(newUser);
    res.send(newUser);
})

app.listen(port,()=>{
    console.log(`Server running as port : ${port}`)
})