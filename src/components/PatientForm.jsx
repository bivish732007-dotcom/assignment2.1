import { useState } from "react";

function PatientForm({ setPatient }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [doctor, setDoctor] = useState("");
  const [hospital, setHospital] = useState("");
  const [error, setError] = useState("");

  const handlePatient = (e) => {
    e.preventDefault();

    if (!name || !age || !bloodGroup || !doctor || !hospital) {
      setError("All patient details are required");
      return;
    }

    setPatient({
      name,
      age,
      bloodGroup,
      doctor,
      hospital,
    });

    setName("");
    setAge("");
    setBloodGroup("");
    setDoctor("");
    setHospital("");
    setError("");
  };

  return (
    <section className="card">
      <h2>Patient Details</h2>

      {error && <p className="error">{error}</p>}

      <form onSubmit={handlePatient}>
        <input
          type="text"
          placeholder="Patient name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Patient age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <select
          value={bloodGroup}
          onChange={(e) => setBloodGroup(e.target.value)}
        >
          <option value="">Select blood group</option>
          <option value="A+">A+</option>
          <option value="B+">B+</option>
          <option value="O+">O+</option>
          <option value="AB+">AB+</option>
          <option value="A-">A-</option>
          <option value="B-">B-</option>
          <option value="O-">O-</option>
          <option value="AB-">AB-</option>
        </select>

        <input
          type="text"
          placeholder="Doctor name"
          value={doctor}
          onChange={(e) => setDoctor(e.target.value)}
        />

        <input
          type="text"
          placeholder="Hospital name"
          value={hospital}
          onChange={(e) => setHospital(e.target.value)}
        />

        <button type="submit">Save Patient</button>
      </form>
    </section>
  );
}

export default PatientForm;