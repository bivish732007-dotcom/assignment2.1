import MedicineCard from "./MedicineCard";

function MedicineList({ medicines, deleteMedicine, updateMedicineStatus }) {
  return (
    <section className="card">
      <h2>Medicine List</h2>

      {medicines.length === 0 ? (
        <p>No medicines added yet.</p>
      ) : (
        <div className="medicine-list">
          {medicines.map((medicine) => (
            <MedicineCard
              key={medicine.id}
              medicine={medicine}
              deleteMedicine={deleteMedicine}
              updateMedicineStatus={updateMedicineStatus}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default MedicineList;