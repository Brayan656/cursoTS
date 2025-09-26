import express from "express"
import cors from "cors"
import dotenv from "dotenv"

dotenv.config();
const app=express();
const PORT=process.env.port||3000;

app.use(cors())
app.use(express.json())

app.get('hello',(req,res)=>{
    res.json({message:"hola"})
});

app.listen(PORT,()=>{
    console.log(`Servidor ejecutado en http://localhost:${PORT}/`);
})