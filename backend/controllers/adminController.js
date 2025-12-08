import validator from "validator";
import bcrypt from "bcrypt";
import { v2 as cloudinary } from "cloudinary";
import doctorModel from "../models/doctorModel.js";
import jwt from "jsonwebtoken";
import appointmentModel from "../models/appointmentModel.js";
import userModel from "../models/userModel.js"

// api for adding doctor
const addDoctor = async (req, res) => {
	try {
		const {
			name,
			email,
			password,
			speciality,
			degree,
			experience,
			about,
			fees,
			address,
		} = req.body;

		const imageFile = req.file;

		// console.log({name, email, password, speciality, degree, experience, about, fees, address}, imageFile); // for testing
		if (
			!name ||
			!email ||
			!password ||
			!speciality ||
			!degree ||
			!experience ||
			!about ||
			!fees ||
			!address
		) {
			return res.json({
				success: false,
				message: "All fields are required, details are missing",
			});
		}

		// validating email
		if (!validator.isEmail(email)) {
			return res.json({ success: false, message: "Invalid Email" });
		}

		// validating strong password
		if (password.length < 8) {
			return res.json({
				success: false,
				message: "Password must be at least 8 characters long",
			});
		}

		// hashing password
		const salt = await bcrypt.genSalt(10);
		const hashedPassword = await bcrypt.hash(password, salt);

		// upload image to cloudinary
		const imageUpload = await cloudinary.uploader.upload(imageFile.path, {
			resource_type: "image",
		});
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
			date: Date.now(),
		};

		const newDoctor = new doctorModel(doctorData);
		await newDoctor.save();

		console.log(newDoctor);

		res.json({ success: true, message: "Doctor added successfully" });
	} catch (error) {
		console.log("Error in adding doctor..........", error);
		res
			.status(500)
			.json({
				success: false,
				message: "Error in adding doctor",
				error: error.message,
			});
	}
};

// API for admin Login
const loginAdmin = async (req, res) => {
	try {
		const { email, password } = req.body;
        // console.log(email, password); // for testing
		if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
			const token = jwt.sign(email + password, process.env.JWT_SECRET); // this will be used to veriry in authAdmin middleware
			res.json({success: true, token});
		} 
        else {
			res.json({ success: false, message: "Invalid credentials" });
		}
	} catch (error) {
		console.log(error);
		res.json({ success: false, message: error.message });
	}
};

// API to get all doctors list for admin panel
const allDoctors = async (req, res) => {
    try {
        const doctors = await doctorModel.find({}).select("-password");
        res.json({ success: true, doctors });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

// API to get all appointments list for admin panel
const appointmentsAdmin = async (req, res) => {
    try {

        const appointments = await appointmentModel.find({});
        res.json({ success: true, appointments })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }

}

// API for appointment cancellation
const appointmentCancel = async (req, res) => {
	try {
		const { appointmentId } = req.body;

		const appointmentData = await appointmentModel.findById(appointmentId);

		
		await appointmentModel.findByIdAndUpdate(appointmentId, {cancelled: true});

		// releasing doctor slot

		const { docId, slotDate, slotTime } = appointmentData;

		const doctorData = await doctorModel.findById(docId);

		let slots_booked = doctorData.slots_booked;

		slots_booked[slotDate] = slots_booked[slotDate].filter(
			(time) => time !== slotTime
		);

		await doctorModel.findByIdAndUpdate(docId, { slots_booked });

		res.json({ success: true, message: "Appointment Cancelled" });
	} catch (error) {
		console.log(error);
		res.json({ success: false, message: error.message });
	}
};



// API to get dashboard data for admin panel
const adminDashboard = async (req, res) => {
    try {

        const doctors = await doctorModel.find({})
        const users = await userModel.find({})
        const appointments = await appointmentModel.find({})

        // data for the dashboard, add more stats in future
        const dashData = {
            doctors: doctors.length,
            appointments: appointments.length,
            patients: users.length,
            latestAppointments: appointments.reverse(),
        }

        res.json({ success: true, dashData })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}


export {addDoctor, loginAdmin, allDoctors, appointmentsAdmin, appointmentCancel, adminDashboard };
