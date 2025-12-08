import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';


function MyAppointments(props) {

    const { backendUrl, token, getDoctorsData } = useContext(AppContext);  // just for now, using this doctors data, but after backend integration, we will fetch appointments data from backend
    const navigate = useNavigate();

    const [appointments, setAppointments] = useState([]);

    const months = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const slotDateFormat = (slotDate) => {
        const dateArray = slotDate.split("_");
        return dateArray[0] + " " + months[Number(dateArray[1])] + ", " + dateArray[2];
    }


    const getUserAppointments = async () => {
        try {
            const { data } = await axios.get(backendUrl + '/api/user/appointments', { headers: { token } });

            if (data.success) {
                setAppointments(data.appointments.reverse());
                console.log(appointments);
            }

        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    }

    const cancelAppointment = async (appointmentId) => {
        try {
            console.log("cancelling appointment with id : " + appointmentId);
            const { data } = await axios.post(backendUrl + "/api/user/cancel-appointment", { appointmentId }, { headers: { token } });
            if (data.success) {
                toast.success(data.message);
                getUserAppointments();
                getDoctorsData();
            }
            else {
                toast.error(data.message);
            }

        } catch (error) {
            console.log(error);
            toast.error(error.message);

        }
    }

    const initPay = (order) => {
        console.log("payment initiated");
        console.log("order : ", order);
        const options = {
            key: import.meta.env.VITE_RAZORPAY_KEY_ID,
            amount: order.amount,
            currency: order.currency,
            name: 'Appointment Payment',
            description: "Appointment Payment",
            order_id: order.id,
            receipt: order.receipt,
            handler: async (response) => {

                console.log(response)

                try {
                    const { data } = await axios.post(backendUrl + "/api/user/verify-razorpay", response, { headers: { token } });
                    if (data.success) {
                        navigate('/my-appointments')
                        getUserAppointments()
                    }
                } catch (error) {
                    console.log(error)
                    toast.error(error.message)
                }
            }
        };

        console.log("got the options object");
        const rzp = new window.Razorpay(options);
        rzp.open();
    };

    // Function to make payment using razorpay
    const appointmentRazorpay = async (appointmentId) => {
        try {
            console.log("apointment started ", appointmentId);
            const { data } = await axios.post(backendUrl + '/api/user/payment-razorpay', { appointmentId }, { headers: { token } })

            if (data.success) {
                initPay(data.order)
                // console.log(data.order);
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    useEffect(() => {
        if (token) {
            getUserAppointments();
        }
    }, [token])

    return (
        <div>
            <p className='pb-3 mt-12  font-medium  text-zinc-700 border-b border-gray-400'>My Appointments</p>
            {appointments.length == 0 ? "You havn't booked any appointment yet. Go to Doctors page to book appointment" : ""}
            <div>
                {appointments.map((item, index) => (
                    // item ==> single appointment
                    <div
                        className="grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-2 border-gray-300 border-b"
                        key={index}
                    >
                        <div>
                            <img
                                onClick={() => navigate(`/appointment/${item.docData._id} `)}
                                className=" cursor-pointer w-32 h-32 object-cover bg-indigo-50"
                                src={item.docData.image}
                                alt=""
                            />
                        </div>
                        <div className=" flex-1 text-sm text-zinc-600">
                            <p onClick={() => navigate(`/appointment/${item.docData._id} `)} className="cursor-pointer text-neutral-800 font-semibold">
                                {item.docData.name}
                            </p>
                            <p className="cursor-pointer" onClick={() => navigate(`/doctors/${item.docData.speciality} `)}>{item.docData.speciality}</p>
                            <p className="text-zinc-700 font-medium mt-1">Address:</p>
                            <p className="text-xs">{item.docData.address.line1}</p>
                            <p className="text-xs">{item.docData.address.line2}</p>
                            <p className="text-xs mt-1">
                                <span className="text-sm text-neutral-700 font-medium">
                                    Date & Time:
                                </span>{" "}
                                {slotDateFormat(item.slotDate)}, {item.slotTime}
                            </p>
                        </div>

                        {/* just for css */}
                        <div></div>


                        <div className="flex flex-col gap-2 justify-end">
                            {!item.cancelled &&  item.payment && !item.isCompleted && (
                                <button className='sm:min-w-48 py-2 text-sm text-center border rounded text-stone-50 bg-indigo-500 hover:bg-indigo-600 transition-all duration-300'>
                                    Paid
                                </button>
                            )}
                            {!item.cancelled && !item.payment && !item.isCompleted && (
                                <button 
                                onClick={() => appointmentRazorpay(item._id)}
                                className="text-sm text-stone-500 text-center sm:min-w-48 py-2 border rounded hover:bg-[var(--primary)] hover:text-white transition-all duration-300">
                                    Pay Online
                                </button>
                            )}
                            {!item.cancelled && !item.isCompleted && (
                                <button
                                    onClick={() => cancelAppointment(item._id)}
                                    className="text-sm text-stone-500 text-center sm:min-w-48 py-2 border rounded hover:bg-red-600 hover:text-white transition-all duration-300"
                                >
                                    Cancel appointment
                                </button>
                            )}
                            {item.cancelled && !item.isCompleted && (
                                <button className="hover:bg-pink-50 text-sm sm:min-w-48 py-2 border border-red-500 rounded text-red-500">
                                    Appointment cancelled
                                </button>
                            )}
                            {item.isCompleted && (
                                <button className='text-sm sm:min-w-48 py-2 border border-green-500 rounded text-green-500 hover:bg-green-100 transition-all duration-300'>
                                    Completed
                                </button>
                            )

                            }
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default MyAppointments;