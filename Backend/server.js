import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import urlRoutes from "./routes/urlRoutes.js";
import { redirectUrl } from "./controllers/urlController.js";

const PORT = process.env.PORT || 3000;
const app = express();
//Middlewares
app.use(cors());
app.use(express.json());

app.get("/",async (req,res)=>{
    res.send("URL shortener server is running");
})
connectDB();

app.use("/api",urlRoutes);

app.get("/:shortCode", redirectUrl);

app.listen(PORT,()=>{
    console.log(`Server running at http://localhost:${PORT}`);
})