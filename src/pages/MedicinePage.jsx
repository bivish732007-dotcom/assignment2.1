import MedicineForm from "../components/MedicineForm";
import MedicineList from "../components/MedicineList";

function MedicinePage({
  medicines,
  addMedicine,
  deleteMedicine,
  updateMedicineStatus,
}) {
  return (
    <main className="container">
      <div className="grid">
        <MedicineForm addMedicine={addMedicine} />
      </div>

      <MedicineList
        medicines={medicines}
        deleteMedicine={deleteMedicine}
        updateMedicineStatus={updateMedicineStatus}
      />
    </main>
  );
}

export default MedicinePage;