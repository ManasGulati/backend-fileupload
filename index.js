const express=require('express');
const app=express();
require('dotenv').config();
const {db}=require("./config/db");
const {router}=require("./routes/route");
const server=require("express-fileupload");
const {ClCon}=require("./config/cloudinary");

app.use(express.json());   
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, ngrok-skip-browser-warning');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});
app.use(server({
    useTempFiles : true,
    tempFileDir : '/tmp/'
}));
db();
app.use(router);
ClCon();


app.listen(process.env.PORT,()=>{
    console.log("server Started");
})
