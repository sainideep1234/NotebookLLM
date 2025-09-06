import express from "express";
import cors from "cors";

const PORT = process.env.PORT || 4000;
const app = express();



app.listen(PORT , ()=>{
    console.log(`SERVER is running on ${PORT}`);
})