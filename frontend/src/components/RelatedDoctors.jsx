import { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const RelatedDoctors = ({ speciality, docId }) => {
    const { doctors } = useContext(AppContext);
    const navigate = useNavigate();

    const [relDoc, setRelDocs] = useState([]);

    useEffect(() => {
        if (doctors.length > 0 && speciality) {
            const doctorsData = doctors.filter(
                (doc) => doc.speciality === speciality && doc._id !== docId
            );
            setRelDocs(doctorsData);
        }
    }, [doctors, speciality, docId]);

    return (
        <div className="flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10">
            <h1 className="text-3xl font-medium">Top Doctors to Book</h1>
            <p className="sm:w-1/3 text-center text-sm">Simply browse through our extensive list of trusted doctors.</p>
            <div className="w-full grid grid-auto gap-4 pt-5 gap-y-6 px-3 sm:px-0 ">
                {relDoc.slice(0, 5).map((doctor, index) => (
                    <div onClick={() => { navigate(`/appointment/${doctor._id} `); scrollTo(0, 0); }} className="border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500" key={index}>
                        <img className={`bg-blue-50 object-cover max-h-32 ${ !doctor.available ? 'grayscale' : ""} w-full`} src={doctor.image} alt="" />
                        <div className="p-4">
                            <div className= {` flex items-center gap-2 text-sm text-center ${ doctor.available ? 'text-green-500' : 'text-gray-500'} `}>
                            <p className={`w-2 h-2 ${ doctor.available ? 'bg-green-500' : 'bg-gray-500'} rounded-full`}></p>
                            <p>
                                {doctor.available ? "Available" : "Unavailable"}
                            </p>
                        </div>
                            <p className="text-gray-900 text-lg font-medium">{doctor.name}</p>
                            <p className="text-gray-600 text-sm">{doctor.speciality}</p>
                        </div>
                    </div>
                ))}
            </div>
            <button onClick={() => {
                navigate('/doctors');
                scrollTo(0, 0);
            }
            }
                className="cursor-pointer hover:font-medium hover:bg-blue-200 bg-blue-100 text-gray-600 px-12 py-3 rounded-full mt-10">
                    more
            </button>
        </div>
    );
};

export default RelatedDoctors;