import PatientForm from "../components/PatientForm";

function PatientPage({ setPatient }) {
  return (
    <main className="container">
      <PatientForm setPatient={setPatient} />
    </main>
  );
}

export default PatientPage;