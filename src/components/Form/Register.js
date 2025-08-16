import React, { useState } from "react";
import loginImage from '../../assets/img/loginImg.png';
import Nav from '../Home/Nav';
import { FaUser, FaClinicMedical, FaClock } from "react-icons/fa";

function Registration() {
    const [activeTab, setActiveTab] = useState("Doctor");

    const [personalInfo, setPersonalInfo] = useState({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
        department: "",
        gender: "",
        certificate: null,
        age: "",
    });
    const [clinicDetails, setClinicDetails] = useState({
        address: "",
        appointmentFee: "",
        consultationFee: "",
        profilePhoto: null,
    });
    const [availability, setAvailability] = useState(
        ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map(
            (day) => ({
                day,
                active: false,
                times: [{ from: "", to: "" }],
            })
        )
    );

    const toggleDay = (index) => {
        const updated = [...availability];
        updated[index].active = !updated[index].active;
        setAvailability(updated);
    };

    const handleTimeChange = (dayIndex, timeIndex, field, value) => {
        const updated = [...availability];
        updated[dayIndex].times[timeIndex][field] = value;
        setAvailability(updated);
    };

    const addTimeSlot = (dayIndex) => {
        const updated = [...availability];
        updated[dayIndex].times.push({ from: "", to: "" });
        setAvailability(updated);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log({
            role: activeTab,
            personalInfo,
            clinicDetails,
            availability,
        });
    };

    return (
        <>
            <Nav />
            <section className="login d-flex align-items-center">
                <div className="container">
                    <div className="login-co row w-100 overflow-hidden align-items-center">
                        <div className="col-lg-6 d-none d-lg-block position-relative  p-0 overflow-hidden">
                            <img src={loginImage} className="login-img" alt="Register" />
                            <div className="position-absolute top-50 start-50 translate-middle text-white text-center">
                                <h2 className="fw-bold mb-3">JOIN US!</h2>
                                <p>"Create your account and take care of your health or your patients with ease"</p>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="bg-white p-5 form-text">
                                <div className="d-flex mb-3">
                                    <button
                                        type="button"
                                        className={`btn me-2 ${activeTab === "Doctor" ? "btn-teal" : "btn-outline-teal"}`}
                                        onClick={() => setActiveTab("Doctor")}
                                    >
                                        Doctor
                                    </button>
                                    <button
                                        type="button"
                                        className={`btn ${activeTab === "Patient" ? "btn-teal" : "btn-outline-teal"}`}
                                        onClick={() => setActiveTab("Patient")}
                                    >
                                        Patient
                                    </button>
                                </div>
                                <form onSubmit={handleSubmit}>
                                    <div className="accordion" id="registerAccordion">

                                        <div className="accordion-item">
                                            <h2 className="accordion-header">
                                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#personal">
                                                    <FaUser className="icon" />    Personal Information
                                                </button>
                                            </h2>
                                            <div id="personal" className="accordion-collapse collapse " data-bs-parent="#registerAccordion">
                                                <div className="accordion-body row g-2">

                                                    <div className="col-md-6">
                                                        <input type="text" className="form-control" placeholder="Full Name"
                                                            value={personalInfo.fullName}
                                                            onChange={(e) => setPersonalInfo({ ...personalInfo, fullName: e.target.value })}
                                                        />
                                                    </div>

                                                    <div className="col-md-6">
                                                        <input type="email" className="form-control" placeholder="Email/Phone"
                                                            value={personalInfo.email}
                                                            onChange={(e) => setPersonalInfo({ ...personalInfo, email: e.target.value })}
                                                        />
                                                    </div>

                                                    <div className="col-md-6">
                                                        <input type="password" className="form-control" placeholder="Password"
                                                            value={personalInfo.password}
                                                            onChange={(e) => setPersonalInfo({ ...personalInfo, password: e.target.value })}
                                                        />
                                                    </div>
                                                    <div className="col-md-6">
                                                        <input type="password" className="form-control" placeholder="Confirm Password"
                                                            value={personalInfo.confirmPassword}
                                                            onChange={(e) => setPersonalInfo({ ...personalInfo, confirmPassword: e.target.value })}
                                                        />
                                                    </div>


                                                    {activeTab === "Doctor" ? (
                                                        <div className="col-md-6">
                                                            <select className="form-control"
                                                                value={personalInfo.department}
                                                                onChange={(e) => setPersonalInfo({ ...personalInfo, department: e.target.value })}
                                                            >
                                                                <option value="">Department</option>
                                                                <option value="Cardiology">Cardiology</option>
                                                                <option value="Neurology">Neurology</option>
                                                                <option value="Dentistry">Dentistry</option>
                                                            </select>
                                                        </div>
                                                    ) : (
                                                        <div className="col-md-6">
                                                            <input type="number" className="form-control" placeholder="Age"
                                                                value={personalInfo.age}
                                                                onChange={(e) => setPersonalInfo({ ...personalInfo, age: e.target.value })}
                                                            />
                                                        </div>
                                                    )}


                                                    <div className="col-md-6">
                                                        <select className="form-control"
                                                            value={personalInfo.gender}
                                                            onChange={(e) => setPersonalInfo({ ...personalInfo, gender: e.target.value })}
                                                        >
                                                            <option value="">Gender</option>
                                                            <option value="Male">Male</option>
                                                            <option value="Female">Female</option>
                                                        </select>
                                                    </div>


                                                    {activeTab === "Doctor" && (
                                                        <div className="col-12">
                                                            <input type="file" className="form-control"
                                                                onChange={(e) => setPersonalInfo({ ...personalInfo, certificate: e.target.files[0] })}
                                                            />
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        {activeTab === "Doctor" && (
                                            <div className="accordion-item">
                                                <h2 className="accordion-header">
                                                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#clinic">
                                                        <FaClinicMedical className="icon" /> Clinic Details
                                                    </button>
                                                </h2>
                                                <div id="clinic" className="accordion-collapse collapse" data-bs-parent="#registerAccordion">
                                                    <div className="accordion-body row g-2">
                                                        <div className="col-12">
                                                            <input type="text" className="form-control" placeholder="Clinic Address"
                                                                value={clinicDetails.address}
                                                                onChange={(e) => setClinicDetails({ ...clinicDetails, address: e.target.value })}
                                                            />
                                                        </div>
                                                        <div className="col-md-6">
                                                            <input type="number" className="form-control" placeholder="Appointment Fee"
                                                                value={clinicDetails.appointmentFee}
                                                                onChange={(e) => setClinicDetails({ ...clinicDetails, appointmentFee: e.target.value })}
                                                            />
                                                        </div>
                                                        <div className="col-md-6">
                                                            <input type="number" className="form-control" placeholder="Consultation Fee"
                                                                value={clinicDetails.consultationFee}
                                                                onChange={(e) => setClinicDetails({ ...clinicDetails, consultationFee: e.target.value })}
                                                            />
                                                        </div>
                                                        <div className="col-12">
                                                            <input type="file" className="form-control"
                                                                onChange={(e) => setClinicDetails({ ...clinicDetails, profilePhoto: e.target.files[0] })}
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        )}


                                        {activeTab === "Doctor" && (
                                            <div className="accordion-item">
                                                <h2 className="accordion-header">
                                                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#availability">
                                                        <FaClock className="icon" /> Availability Schedule
                                                    </button>
                                                </h2>
                                                <div id="availability" className="accordion-collapse collapse" data-bs-parent="#registerAccordion">
                                                    <div className="accordion-body">
                                                        {availability.map((dayItem, dayIndex) => (
                                                            <div key={dayItem.day} className="mb-3 border p-2 rounded">
                                                                <div className="d-flex justify-content-between align-items-center">
                                                                    <span>{dayItem.day}</span>
                                                                    <label className="switch">
                                                                        <input
                                                                            type="checkbox"
                                                                            checked={dayItem.active}
                                                                            onChange={() => toggleDay(dayIndex)}
                                                                        />
                                                                        <span className="slider"></span>
                                                                    </label>
                                                                </div>

                                                                {dayItem.active && (
                                                                    <div className="mt-2">
                                                                        {dayItem.times.map((time, timeIndex) => (
                                                                            <div key={timeIndex} className="d-flex align-items-center gap-2 mb-2">
                                                                                <input
                                                                                    type="time"
                                                                                    value={time.from}
                                                                                    onChange={(e) =>
                                                                                        handleTimeChange(dayIndex, timeIndex, "from", e.target.value)
                                                                                    }
                                                                                />
                                                                                <span>to</span>
                                                                                <input
                                                                                    type="time"
                                                                                    value={time.to}
                                                                                    onChange={(e) =>
                                                                                        handleTimeChange(dayIndex, timeIndex, "to", e.target.value)
                                                                                    }
                                                                                />
                                                                                <button
                                                                                    type="button"
                                                                                    className="btn btn-sm btn-danger"
                                                                                    onClick={() => {
                                                                                        const updated = [...availability];
                                                                                        updated[dayIndex].times.splice(timeIndex, 1);
                                                                                        setAvailability(updated);
                                                                                    }}
                                                                                >
                                                                                    ✕
                                                                                </button>
                                                                            </div>
                                                                        ))}
                                                                        <button
                                                                            type="button"
                                                                            className="btn btn-sm btn-outline-primary"
                                                                            onClick={() => addTimeSlot(dayIndex)}
                                                                        >
                                                                            + Add another Time Slot
                                                                        </button>
                                                                    </div>
                                                                )}
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    <div className="d-flex justify-content-center mt-3">
                                        <button type="submit" className="btn btn-teal">Register</button>
                                    </div>
                                </form>


                                <div className="mt-3 text-center">
                                    Already have an account? <a href="/login" className="text-primary">Login</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div >
            </section >
        </>
    );
}

export default Registration;
