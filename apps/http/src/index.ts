const express = require("express")
const app = express();
import { Request,Response } from "express";
import {SignupSchema} from "@repo/zod/input"

app.get("/",(req:Request ,res:Response)=>{
    res.send("Hello world")
})

app.listen(5000, ()=>{
    console.log(`Server is listening at port`)
})