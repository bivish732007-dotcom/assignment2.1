function MedicineCard({ medicine, deleteMedicine, updateMedicineStatus }) {
  return (
    <div className="medicine-card">
      <div>
        <h3>{medicine.medicineName}</h3>
        <p>Dosage: {medicine.dosage}</p>
        <p>Time: {medicine.time}</p>
        <p>
          Status:{" "}
          <span
            className={
              medicine.status === "Taken" ? "status taken" : "status pending"
            }
          >
            {medicine.status}
          </span>
        </p>
      </div>

      <div className="card-buttons">
        <button onClick={() => updateMedicineStatus(medicine.id)}>
          {medicine.status === "Pending" ? "Mark Taken" : "Mark Pending"}
        </button>

        <button
          className="delete-btn"
          onClick={() => deleteMedicine(medicine.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default MedicineCard;