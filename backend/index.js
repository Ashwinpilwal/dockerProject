const express = require('express');
const app = express();

const bodyParser = require('body-parser')
const cors = require('cors')
const AuthRouter = require('./Router/authRouter')
const ProductRouter = require('./Router/ProductRouter')
// const DemoRouter = require('./Router/DemoRouter')



require('dotenv').config();
require('./models/db');

const PORT = process.env.PORT || 8080;

app.get('/ping', (req, res)=>{
    res.send("PONG");
})  

app.use(bodyParser.json());
app.use(cors()); //Allows request from another port
app.use('/auth', AuthRouter);

app.use('/products', ProductRouter);
// app.use('/demo', DemoRouter);
 
app.listen(PORT, ()=>{
    console.log(`Server is running on ${PORT}`)
})

