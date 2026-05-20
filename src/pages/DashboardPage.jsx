import Dashboard from "../components/Dashboard";
import Notification from "../components/Notification";

function DashboardPage({ patient, medicines, appointments, reports }) {
  return (
    <main className="container">
      <Notification medicines={medicines} appointments={appointments} />

      <Dashboard
        patient={patient}
        medicines={medicines}
        appointments={appointments}
        reports={reports}
      />
    </main>
  );
}

export default DashboardPage;