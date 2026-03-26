import express from 'express'; 
import {getCurrentUser, registerUser, updatePassword, updateProfile,loginUser} from '../controller/userController.js'; 
import { authmiddleware } from '../middleware/auth.js';
const userRouter = express.Router();
userRouter.post("/register" , registerUser);
userRouter.post("/login" , loginUser);
 //protected route
userRouter.get("/me",authmiddleware,getCurrentUser);
userRouter.put("/profile",authmiddleware,updateProfile);
 userRouter.put("/password",authmiddleware,updatePassword);
export default userRouter;
