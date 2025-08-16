import React, { useState } from "react";
import { FaUser, FaClinicMedical, FaClock } from "react-icons/fa";
import "../../styles/ProfileEdit.css";

function ProfileForm({ type, onBack }) {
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

    return (
        <div className="edit-profile">
            <div className="edit-header">
                <span className="back-link" onClick={onBack}>
                    ← Back to Profile
                </span>
                <div className="edit-titles">
                    <h2>Edit Profile</h2>
                    <p>Update your information</p>
                </div>
            </div>

            {/* Personal Information */}
            <section className="section-box">
                <h3 className="section-title">
                    <FaUser className="icon" /> Personal Information
                </h3>
                <div className="form-grid">
                    <input type="text" placeholder="Full Name" />
                    {type !== "doctor" && ( 
                        <input type="number" placeholder="Age" />
                    )}
                    <input type="email" placeholder="Email/Phone" />
                    {type === "doctor" && <input type="text" placeholder="Department" />}
                    <select>
                        <option>Gender</option>
                        <option>Male</option>
                        <option>Female</option>
                    </select>
                    <input type="password" placeholder="New Password" />
                    <input type="password" placeholder="Confirm Password" />
                    {type === "doctor" && (
                        <div className="upload-box">
                            <input type="file" id="upload-cert" />
                            <label htmlFor="upload-cert">Upload graduation certificate</label>
                        </div>
                    )}
                </div>
            </section>

            {/* Clinic Details */}
            {type === "doctor" && (
                <section className="section-box">
                    <h3 className="section-title">
                        <FaClinicMedical className="icon" /> Clinic Details
                    </h3>
                    <div className="form-grid">
                        <input type="text" placeholder="Change your clinic's address" />
                        <input type="number" placeholder="Update appointment fee" />
                        <input type="number" placeholder="Update consultation fee" />
                        <div className="profile-photo">
                            <label>Change Profile Photo</label>
                            <input type="file" accept="image/*" />
                        </div>
                    </div>
                </section>
            )}

            {/* Availability Schedule */}
            {type === "doctor" && (
                <section className="section-box">
                    <h3 className="section-title">
                        <FaClock className="icon" /> Availability Schedule
                    </h3>
                    <div className="availability">
                        {availability.map((dayItem, dayIndex) => (
                            <div className="schedule-item" key={dayItem.day}>
                                <div className="day-row">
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
                                    <div className="time-inputs">
                                        {dayItem.times.map((time, timeIndex) => (
                                            <div key={timeIndex} className="time-slot">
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
                                                    className="delete-time-btn"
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
                                            className="add-time-btn"
                                            onClick={() => addTimeSlot(dayIndex)}
                                        >
                                            + Add another Time Slot
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            )}

            <div className="actions">
                <button className="cancel-btn">Cancel</button>
                <button className="save-btn">Save Changes</button>
            </div>
        </div>
    );
}

export default ProfileForm;
