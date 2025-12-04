import validator from 'validator';
import bcrypt from 'bcrypt';
import {v2 as cloudinary} from 'cloudinary';
import doctorModel from '../models/doctorModel.js';

// api for adding doctor
const addDoctor = async (req, res) => {
    try{

        const {name, email, password, speciality, degree, experience, about, fees, address} = req.body;

        const imageFile = req.file;

        // console.log({name, email, password, speciality, degree, experience, about, fees, address}, imageFile); // for testing
        if(!name || !email || !password || !speciality || !degree || !experience || !about || !fees || !address){
            return res.json({success: false, message: "All fields are required, details are missing"});
        }

        // validating email
        if(!validator.isEmail(email)){
            return res.json({success: false, message: "Invalid Email"});
        }

        // validating strong password
        if(password.length < 8){
            return res.json({success: false, message: "Password must be at least 8 characters long"});
        }

        // hashing password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);


        // upload image to cloudinary
        const imageUpload = await cloudinary.uploader.upload(imageFile.path, {resource_type: 'image'});
        const imageUrl = imageUpload.secure_url;

        const doctorData = {
            name, 
            email,
            image: imageUrl,
            password: hashedPassword,
            speciality,
            degree,
            experience,
            about,
            fees,
            address: JSON.parse(address),
            date: Date.now()
        }

        const newDoctor = new doctorModel(doctorData);
        await newDoctor.save();

        res.json({success: true, message: "Doctor added successfully"});

    }
    catch(error){
        console.log("Error in adding doctor:", error);
        res.status(500).json({success: false, message: "Error in adding doctor", error: error.message}); 
    }
}

export default addDoctor;



