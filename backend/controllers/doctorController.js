import doctorModel from "../models/doctorModel.js";
import bycrypt from "bcrypt";
import jwt from "jsonwebtoken";
import appointmentModel from "../models/appointmentModel.js";

const changeAvailability = async (req, res) => {
	try {
		const { docId } = req.body;
		const docData = await doctorModel.findById(docId);
		await doctorModel.findByIdAndUpdate(docId, {
			available: !docData.available,
		});
        console.log(docData);
		res.json({ success: true, message: "Availability of " + docData.name + " changed to : "  +  (!docData.available ? "Available" : "Not Available")  });
	} catch (error) {
		console.log(error);
		res.json({ success: false, message: error.message });
	}
};

const doctorList = async (req, res) => {
	try {
		const doctors = await doctorModel.find({}).select(["-password", "-email"]);

		res.json({ success: true, doctors });
	} catch (error) {
		console.log(error);
		res.json({ success: false, message: error.message });
	}
};

// API for doctor Login
const loginDoctor = async (req, res) => {
	try {
		const { email, password } = req.body;
		const doctor = await doctorModel.findOne({ email });

		if (!doctor) {
			return res.json({ success: false, message: "Invalid credentials(email)" });
		}

		const isMatch = await bycrypt.compare(password, doctor.password);

		if (isMatch) {
			const token = jwt.sign({ _id: doctor._id }, process.env.JWT_SECRET);
			res.json({ success: true, token });
		} else {
			res.json({ success: false, message: "Invalid credentials(Password)" });
		}
	} catch (error) {
		console.log(error);
		res.json({ success: false, message: error.message });
	}
};

// API to get doctor appointments for doctor panel
const appointmentsDoctor = async (req, res) => {
	try {
		const { docId } = req;
		const appointments = await appointmentModel.find({ docId });

		res.json({ success: true, appointments });
	} catch (error) {
		console.log(error);
		res.json({ success: false, message: error.message });
	}
};

// API to mark appointment completed for doctor panel
const appointmentComplete = async (req, res) => {
	try {
		const { appointmentId } = req.body;
        const {docId} = req;

		const appointmentData = await appointmentModel.findById(appointmentId);

        // check if the doctor is same as with whome the appointment is booked
		if (appointmentData && appointmentData.docId === docId) {
            await appointmentModel.findByIdAndUpdate(appointmentId, {isCompleted: true });
			return res.json({ success: true, message: "Appointment Completed" });
		} else {
            return res.json({ success: false, message: "Completion Failed" });
		}
	} catch (error) {
        console.log(error);
		res.json({ success: false, message: error.message });
	}
};

// API to cancel appointment for doctor panel
const appointmentCancel = async (req, res) => {
    try {
        const { appointmentId } = req.body;
        const {docId} = req;
        
		const appointmentData = await appointmentModel.findById(appointmentId);
        
        // check if the doctor is same as with whome the appointment is booked
		if (appointmentData && appointmentData.docId === docId) {
			await appointmentModel.findByIdAndUpdate(appointmentId, {
				cancelled: true,
			});
			return res.json({ success: true, message: "Appointment Cancelled" });
		} else {
			return res.json({ success: false, message: "Cancellation Failed" });
		}
	} catch (error) {
		console.log(error);
		res.json({ success: false, message: error.message });
	}
};

// API to get dashboard data for doctor panel
const doctorDashboard = async (req, res) => {
	try {
		const { docId } = req;
		const appointments = await appointmentModel.find({ docId });

		let earnings = 0;

		appointments.map((item) => {
			if (item.isCompleted || item.payment) {
				earnings += item.amount;
			}
		});

		let patients = [];

		appointments.map((item) => {
			if (!patients.includes(item.userId)) {
				patients.push(item.userId);
			}
		});

		const dashData = {
			earnings,
			appointments: appointments.length,
			patients: patients.length,
			latestAppointments: appointments.reverse().slice(0, 5),
		};

		res.json({ success: true, dashData });
	} catch (error) {
		console.log(error);
		res.json({ success: false, message: error.message });
	}
};

// API to get doctor profile for Doctor panel
const doctorProfile = async (req, res) => {
	try {
		const { docId } = req;
		const profileData = await doctorModel.findById(docId).select("-password");

		res.json({ success: true, profileData });
	} catch (error) {
		console.log(error);
		res.json({ success: false, message: error.message });
	}
};

// API to update doctor profile data from Doctor panel
const updateDoctorProfile = async (req, res) => {
	try {
		const { fees, address, available, about } = req.body;
        console.log(fees, address, available, about);
        const {docId} = req;

		await doctorModel.findByIdAndUpdate(docId, { fees, address, available, about });
        // console.log(await doctorModel.findById(docId));

		res.json({ success: true, message: "Profile Updated" });
	} catch (error) {
		console.log(error);
		res.json({ success: false, message: error.message });
	}
};

export {
	changeAvailability,
	doctorList,
	loginDoctor,
	appointmentsDoctor,
	appointmentCancel,
	appointmentComplete,
	doctorDashboard,
	doctorProfile,
	updateDoctorProfile,
};
