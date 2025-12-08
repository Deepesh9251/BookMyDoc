import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";

function Doctors() {
    const { speciality } = useParams();
    const { doctors } = useContext(AppContext);
    const [filteredDoc, setFilteredDoc] = useState([]);
    const [showFilter, setShowFilter] = useState(false);
    const navigate = useNavigate();

    const applyFilter = () => {
        if (speciality) {
            setFilteredDoc(doctors.filter((doc) => doc.speciality === speciality));
        }
        else {
            setFilteredDoc(doctors);
        }
    };

    useEffect(() => {
        applyFilter();
    }, [speciality, doctors]);



    return (
        <div>
            <p className="text-gray-600">Browse through Doctors Specialities</p>
            <div className="flex flex-col sm:flex-row items-start gap-5 mt-5">

                <button
                    className={`py-1 px-3 border rounded text-sm transition-all sm:hidden ${showFilter ? "bg-[var(--primary)] text-white" : ""
                        }`}
                    onClick={() => setShowFilter((prev) => !prev)}
                >
                    Filters
                </button>

                <div className={`flex-col gap-4 text-sm text-gray-600 ${showFilter ? "flex" : "hidden sm:flex "}}`}>
                    <p onClick={() => { speciality === 'General Physician' ? navigate('/doctors') : navigate('/doctors/General Physician') }} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality === 'General Physician' ? "bg-indigo-100 text-black" : ''}`}>General Physician</p>
                    <p onClick={() => { speciality === 'Gynecologist' ? navigate('/doctors') : navigate('/doctors/Gynecologist') }} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality === 'Gynecologist' ? "bg-indigo-100 text-black" : ''}`}>Gynecologist</p>
                    <p onClick={() => { speciality === 'Dermatologist' ? navigate('/doctors') : navigate('/doctors/Dermatologist') }} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality === 'Dermatologist' ? "bg-indigo-100 text-black" : ''}`}>Dermatologist</p>
                    <p onClick={() => { speciality === 'Pediatricians' ? navigate('/doctors') : navigate('/doctors/Pediatricians') }} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality === 'Pediatricians' ? "bg-indigo-100 text-black" : ''}`}>Pediatricians</p>
                    <p onClick={() => { speciality === 'Neurologist' ? navigate('/doctors') : navigate('/doctors/Neurologist') }} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality === 'Neurologist' ? "bg-indigo-100 text-black" : ''}`}>Neurologist</p>
                    <p onClick={() => { speciality === 'Gastroenterologist' ? navigate('/doctors') : navigate('/doctors/Gastroenterologist') }} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality === 'Gastroenterologist' ? "bg-indigo-100 text-black" : ''}`}>Gastroenterologist</p>
                </div>
                <div className="w-full grid grid-auto gap-4 gap-y-6">
                    {
                        filteredDoc.map((doctor, index) => (
                            <div onClick={() => navigate(`/appointment/${doctor._id} `)} className="border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500" key={index}>
                                <img className={`bg-blue-50 ${!doctor.available ? 'grayscale' : ""} object-cover max-h-32 w-full`} src={doctor.image} alt="" />
                                <div className="p-4">
                                    <div className={` flex items-center gap-2 text-sm text-center ${doctor.available ? 'text-green-500' : 'text-gray-500'} `}>
                                        <p className={`w-2 h-2 ${doctor.available ? 'bg-green-500' : 'bg-gray-500'} rounded-full`}></p>
                                        <p>
                                            {doctor.available ? "Available" : "Unavailable"}
                                        </p>
                                    </div>
                                    <p className="text-gray-900 text-lg font-medium">{doctor.name}</p>
                                    <p className="text-gray-600 text-sm">{doctor.speciality}</p>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    );
}

export default Doctors;