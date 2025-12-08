import express from 'express';
import { registerUser, loginUser, getProfile, updateProfile, bookAppointment, listAppointment, cancelAppointment, paymentRazorpay, verifyRazorpay } from '../controllers/userController.js';
import authUser from '../middlewares/authUser.js';
import upload from '../middlewares/multer.js';

const userRouter = express.Router();


userRouter.post('/register', registerUser); // Route for user registration
userRouter.post('/login', loginUser); // Route for user login
userRouter.get('/get-profile', authUser, getProfile); // Route to get user profile
userRouter.post('/update-profile', upload.single('image'), authUser, updateProfile); // Route to update user profile
userRouter.post('/book-appointment', authUser, bookAppointment); // Route to book an appointment
userRouter.get('/appointments', authUser, listAppointment);
userRouter.post('/cancel-appointment',authUser, cancelAppointment)
userRouter.post('/payment-razorpay', authUser, paymentRazorpay);
userRouter.post('/verify-razorpay', authUser, verifyRazorpay)


export default userRouter;