import express from 'express';
import cors from 'cors';
import 'dotenv/config';


// app config
const app = express();
const PORT = process.env.PORT || 4000;

// middlewares
app.use(cors());
app.use(express.json());


// api endpoints
app.get('/', (req, res) => {
    res.send("API Working");
})



// start server
app.listen(PORT, ()=>{
    console.log("Server started at port: ", PORT);
})