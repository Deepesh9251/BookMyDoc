import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Doctors from "./pages/Doctors";
import Login from "./pages/Login";
import MyProfile from "./pages/MyProfile";
import MyAppointments from "./pages/MyAppointments";
import Appointment from "./pages/Appointment";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { ToastContainer, toast } from 'react-toastify';
import { Navigate } from "react-router-dom";
import PrivacyPolicy from "./pages/PrivacyPolicy";

function App(props) {
    return(
        <div className="mx-4 sm:mx-[10%]">
            <ToastContainer />
            <Navbar />
            <Routes>
                <Route path="*" element={<Navigate to="/" replace />} />

                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/doctors" element={<Doctors />} />
                <Route path="/doctors/:speciality" element={<Doctors />} />
                <Route path="/login" element={<Login />} />
                <Route path="/my-profile" element={<MyProfile />} />
                <Route path="/my-appointments" element={<MyAppointments />} />
                <Route path="/appointment/:docId" element={<Appointment />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />


                // for production build with basename /BookMyDoc
                {/* <Route path="/BookMyDoc" element={<Home />} />
                <Route path="/BookMyDoc/login" element={<Login />} />
                <Route path="/BookMyDoc/about" element={<About />} />
                <Route path="/BookMyDoc/contact" element={<Contact />} />
                <Route path="/BookMyDoc/doctors" element={<Doctors />} />
                <Route path="/BookMyDoc/doctors/:speciality" element={<Doctors />} />
                <Route path="/BookMyDoc/my-profile" element={<MyProfile />} />
                <Route path="/BookMyDoc/my-appointments" element={<MyAppointments />} />
                <Route path="/BookMyDoc/appointment/:docId" element={<Appointment />} />
                <Route path="/BookMyDoc/privacy-policy" element={<PrivacyPolicy />} /> */}


            </Routes>
            <Footer />

        </div>
    )
}

export default App;