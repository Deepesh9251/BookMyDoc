import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './config/mongodb.js';
import connectCloudinary from './config/cloudinary.js';
import adminRouter from './routes/adminRoute.js';

// app config
const app = express();
const PORT = process.env.PORT || 4000;
connectDB();
connectCloudinary();

// middlewares
app.use(cors());
app.use(express.json());


// api endpoints
app.get('/', (req, res) => {
    console.log("API Working");
    res.send("API Working");
})

app.use('/api/admin', adminRouter);




// start server
app.listen(PORT, ()=>{
    console.log("Server started at port:",PORT);
})