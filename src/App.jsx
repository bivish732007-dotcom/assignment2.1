import { Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import PatientPage from "./pages/PatientPage";
import MedicinePage from "./pages/MedicinePage";
import AppointmentPage from "./pages/AppointmentPage";
import ReportPage from "./pages/ReportPage";

function App() {
  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem("user")) || null;
  });

  const [patient, setPatient] = useState(() => {
    return JSON.parse(localStorage.getItem("patient")) || null;
  });

  const [medicines, setMedicines] = useState(() => {
    return JSON.parse(localStorage.getItem("medicines")) || [];
  });

  const [appointments, setAppointments] = useState(() => {
    return JSON.parse(localStorage.getItem("appointments")) || [];
  });

  const [reports, setReports] = useState(() => {
    return JSON.parse(localStorage.getItem("reports")) || [];
  });

  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem("patient", JSON.stringify(patient));
  }, [patient]);

  useEffect(() => {
    localStorage.setItem("medicines", JSON.stringify(medicines));
  }, [medicines]);

  useEffect(() => {
    localStorage.setItem("appointments", JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem("reports", JSON.stringify(reports));
  }, [reports]);

  const addMedicine = (medicine) => {
    setMedicines([...medicines, medicine]);
  };

  const deleteMedicine = (id) => {
    setMedicines(medicines.filter((item) => item.id !== id));
  };

  const updateMedicineStatus = (id) => {
    setMedicines(
      medicines.map((item) =>
        item.id === id
          ? { ...item, status: item.status === "Pending" ? "Taken" : "Pending" }
          : item
      )
    );
  };

  const addAppointment = (appointment) => {
    setAppointments([...appointments, appointment]);
  };

  const deleteAppointment = (id) => {
    setAppointments(appointments.filter((item) => item.id !== id));
  };

  const addReport = (report) => {
    setReports([...reports, report]);
  };

  const deleteReport = (id) => {
    setReports(reports.filter((item) => item.id !== id));
  };

  const logoutUser = () => {
    setUser(null);
  };

  return (
    <>
      <Navbar user={user} logoutUser={logoutUser} />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<LoginPage setUser={setUser} />} />

        <Route
          path="/dashboard"
          element={
            <DashboardPage
              patient={patient}
              medicines={medicines}
              appointments={appointments}
              reports={reports}
            />
          }
        />

        <Route
          path="/patient"
          element={<PatientPage setPatient={setPatient} />}
        />

        <Route
          path="/medicines"
          element={
            <MedicinePage
              medicines={medicines}
              addMedicine={addMedicine}
              deleteMedicine={deleteMedicine}
              updateMedicineStatus={updateMedicineStatus}
            />
          }
        />

        <Route
          path="/appointments"
          element={
            <AppointmentPage
              appointments={appointments}
              addAppointment={addAppointment}
              deleteAppointment={deleteAppointment}
            />
          }
        />

        <Route
          path="/reports"
          element={
            <ReportPage
              reports={reports}
              addReport={addReport}
              deleteReport={deleteReport}
            />
          }
        />
      </Routes>

      <Footer />
    </>
  );
}

export default App;