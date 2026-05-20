import { useState } from "react";

function AppointmentForm({ addAppointment }) {
  const [doctor, setDoctor] = useState("");
  const [department, setDepartment] = useState("");
  const [date, setDate] = useState("");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");

  const handleAppointment = (e) => {
    e.preventDefault();

    if (!doctor || !department || !date || !reason) {
      setError("All appointment fields are required");
      return;
    }

    const newAppointment = {
      id: Date.now(),
      doctor,
      department,
      date,
      reason,
    };

    addAppointment(newAppointment);

    setDoctor("");
    setDepartment("");
    setDate("");
    setReason("");
    setError("");
  };

  return (
    <section className="card">
      <h2>Book Appointment</h2>

      {error && <p className="error">{error}</p>}

      <form onSubmit={handleAppointment}>
        <input
          type="text"
          placeholder="Doctor name"
          value={doctor}
          onChange={(e) => setDoctor(e.target.value)}
        />

        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        >
          <option value="">Select department</option>
          <option value="Cardiology">Cardiology</option>
          <option value="Orthopedics">Orthopedics</option>
          <option value="Neurology">Neurology</option>
          <option value="Gynecology">Gynecology</option>
          <option value="General">General</option>
        </select>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <input
          type="text"
          placeholder="Reason for visit"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />

        <button type="submit">Book Appointment</button>
      </form>
    </section>
  );
}

export default AppointmentForm;