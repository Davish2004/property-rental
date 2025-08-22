const express = require('express');
const mongoose = require('mongoose');

const booksmodel=require("./models/booksSchema");
const authormodel=require("./models/authorschema");
const publishermodel=require("./models/publisherschema");
const publisherschema = require('./publisherschema');


const app = express();
const url='mongodb+srv://davish1478be22:Davish28@cluster0.dd1c4eh.mongodb.net/2024BEE?retryWrites=true&w=majority&appName=Cluster0'
app.use(express.json());



mongoose.connect(url,{
    useNewUrlParser:true,
    useUniFiedTopology:true
}).then(()=>{
    console.log("Db connected");
}).catch((err)=>{
    console.log(err);
})

booksmodel;
authormodel;
publishermodel;

app.use('/books', booksmodel);
app.use('/authors', authormodel);
app.use('/publications', publisherschema);


app.get('/home/contact', (req,res)=>{
    res.send("Hello G1")
}) 
app.get("/about", (req,res) => {
    res.send("Hello i an about page")
})

app.post('/register',(req,res) =>{
    let inputData = req.body;
    console.log(inputData);
    res.send(inputData);
})
app.listen(3000, () =>{
    console.log('server started on 3000');
    })
