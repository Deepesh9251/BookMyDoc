import express from 'express';
import { registerUser, loginUser, getProfile, updateProfile } from '../controllers/userController.js';
import authUser from '../middlewares/authUser.js';
import upload from '../middlewares/multer.js';

const userRouter = express.Router();


userRouter.post('/register', registerUser); // Route for user registration
userRouter.post('/login', loginUser); // Route for user login
userRouter.get('/get-profile', authUser, getProfile); // Route to get user profile
userRouter.post('/update-profile', upload.single('image'), authUser, updateProfile); // Route to update user profile


export default userRouter;