import express from "express" 
import dotenv from "dotenv"
import connectDB from "./database/db.js"; 
import userRoute from "./routes/user.route.js"
import cors from"cors"
dotenv.config();
const app = express();


//default middleware 
app.use(express.json());
app.use(express.urlencoded({extended:true}));
const PORT= process.env.PORT || 3000;

app.use(cors({
  origin: true,  // your frontend origin

  credentials: true
}));

app.use("/api/v1/user",userRoute) ;


app.listen(PORT,()=>{
    connectDB();
    console.log(`Server listen at port${PORT}`);
})
