// const express = require('express') - commomjs , type in package.json

import express from 'express';
import { ENV } from './lib/env.js';



const app = express();

app.get("/health",(req,res)=>{
    res.status(200).json({message:"Api is up and running "})
})


app.listen(ENV.PORT,()=>console.log("Server is listening to port:",ENV.PORT   ))
