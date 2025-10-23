//require('dotenv').config({path}: './env')  , not a good way
import dotenv from "dotenv"
// better approach
import connectDB from "./db/index.js";
// config dotenv
dotenv.config({
    path: './env'
})


connectDB()   // as async returns promise by definition
.then(()=>{
  app.listen(process.env.PORT || 8000,()=>{
    console.log(` Server is running at port : ${process.env.port}`);
    
  })
})
.catch((err)=>{
  console.log("MONGODB connection failed !!! ", err);
  
})





























// first approach

/*

import mongoose from "mongoose"; 
import { DB_NAME } from "./constants";
import express from "express";
const app = express()(
  // immediately invoked function with async, ';' for cleaning purpose(optional)
  async () => {
    try {
      await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
      app.on("error", (error) => {
        console.log("ERR", error);
        throw error;
      });
      app.listen(process.env.PORT, () => {
        console.log(`App is listening on port ${process.env.PORT}`);
      });
    } catch (error) {
      console.error("ERROr: ", error);
      throw err;
    }
  }
)();
?
*/
