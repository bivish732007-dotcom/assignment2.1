import AppointmentForm from "../components/AppointmentForm";

function AppointmentPage({ appointments, addAppointment, deleteAppointment }) {
  return (
    <main className="container">
      <AppointmentForm addAppointment={addAppointment} />

      <section className="card">
        <h2>Appointment List</h2>

        {appointments.length === 0 ? (
          <p>No appointments booked.</p>
        ) : (
          appointments.map((item) => (
            <div className="list-item" key={item.id}>
              <div>
                <h3>{item.doctor}</h3>
                <p>Department: {item.department}</p>
                <p>Date: {item.date}</p>
                <p>Reason: {item.reason}</p>
              </div>

              <button onClick={() => deleteAppointment(item.id)}>Delete</button>
            </div>
          ))
        )}
      </section>
    </main>
  );
}

export default AppointmentPage;