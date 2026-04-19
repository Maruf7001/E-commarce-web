import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import connectDB from './config/db.js';
import connectCloudinary from './config/cloudinary.js';
import userRouter from './routes/userRoute.js';
import productRouter from './routes/productRoute.js';
import cartRouter from './routes/cartRoute.js';
import orderRouter from './routes/orderRoute.js';



const app = express();



await connectDB()

connectCloudinary()




//Middleware setup.............

app.use(express.json());
app.use(cors());



//Route setup....................
app.use('/api/user', userRouter)
app.use('/api/product', productRouter)
app.use('/api/cart',cartRouter)
app.use('/api/order',orderRouter)


app.get('/', (req, res) => res.send("API is connected successfully"));


//Connect to Mongodb...............


const PORT = process.env.PORT || 4000;


app.listen(PORT, () => {
    console.log("Server is running on Port:" + PORT);
    
})


export default app