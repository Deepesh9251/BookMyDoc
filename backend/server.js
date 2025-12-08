import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './config/mongodb.js';
import connectCloudinary from './config/cloudinary.js';
import adminRouter from './routes/adminRoute.js';
import doctorRouter from './routes/doctorRoute.js';
import userRoute from './routes/userRoute.js';

// app config
const app = express();
const PORT = process.env.PORT || 4000;
connectDB();
connectCloudinary();

// middlewares
app.use(cors({
    origin: [
        "http://localhost:5173",
        "http://localhost:5174",
        "https://bookmydoc-backend-o7b7.onrender.com",
        "https://book-my-doc-alpha.vercel.app", // frontend
        "https://celebrated-biscotti-42cb77.netlify.app" // admin
    ],
    credentials: true
}));

app.use(express.json());


// api endpoints
app.get('/', (req, res) => {
    console.log("API Working");
    res.send("API Working");
})

app.use('/api/admin', adminRouter);
app.use('/api/doctor', doctorRouter);
app.use('/api/user', userRoute);



// start server
app.listen(PORT, ()=>{
    console.log("Server started at port:",PORT);
})