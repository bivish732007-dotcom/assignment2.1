function Dashboard({ patient, medicines, appointments, reports }) {
  const pendingMedicines = medicines.filter(
    (item) => item.status === "Pending"
  ).length;

  return (
    <section className="dashboard">
      <h2>Dashboard Analytics</h2>

      {patient && (
        <div className="patient-info">
          <h3>Patient: {patient.name}</h3>
          <p>Age: {patient.age}</p>
          <p>Blood Group: {patient.bloodGroup}</p>
        </div>
      )}

      <div className="dashboard-grid">
        <div className="stat-card">
          <h3>{medicines.length}</h3>
          <p>Total Medicines</p>
        </div>

        <div className="stat-card">
          <h3>{pendingMedicines}</h3>
          <p>Pending Medicines</p>
        </div>

        <div className="stat-card">
          <h3>{appointments.length}</h3>
          <p>Appointments</p>
        </div>

        <div className="stat-card">
          <h3>{reports.length}</h3>
          <p>Lab Reports</p>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;