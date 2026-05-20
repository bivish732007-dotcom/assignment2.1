import { useState } from "react";

function MedicineForm({ addMedicine }) {
  const [medicineName, setMedicineName] = useState("");
  const [time, setTime] = useState("");
  const [dosage, setDosage] = useState("");
  const [error, setError] = useState("");

  const handleMedicine = (e) => {
    e.preventDefault();

    if (!medicineName || !time || !dosage) {
      setError("All medicine fields are required");
      return;
    }

    const newMedicine = {
      id: Date.now(),
      medicineName,
      time,
      dosage,
      status: "Pending",
    };

    addMedicine(newMedicine);

    setMedicineName("");
    setTime("");
    setDosage("");
    setError("");
  };

  return (
    <section className="card">
      <h2>Add Medicine</h2>

      {error && <p className="error">{error}</p>}

      <form onSubmit={handleMedicine}>
        <input
          type="text"
          placeholder="Medicine name"
          value={medicineName}
          onChange={(e) => setMedicineName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Dosage e.g. 1 tablet"
          value={dosage}
          onChange={(e) => setDosage(e.target.value)}
        />

        <select value={time} onChange={(e) => setTime(e.target.value)}>
          <option value="">Select time</option>
          <option value="Morning">Morning</option>
          <option value="Afternoon">Afternoon</option>
          <option value="Night">Night</option>
        </select>

        <button type="submit">Add Medicine</button>
      </form>
    </section>
  );
}

export default MedicineForm;