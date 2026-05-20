function Notification({ medicines, appointments }) {
  const pendingMedicines = medicines.filter(
    (item) => item.status === "Pending"
  );

  return (
    <section className="notification">
      <h2>Notifications</h2>

      {pendingMedicines.length === 0 && appointments.length === 0 ? (
        <p>No new reminders.</p>
      ) : (
        <>
          {pendingMedicines.map((medicine) => (
            <p key={medicine.id}>
              Medicine Reminder: Take {medicine.medicineName} in the{" "}
              {medicine.time}
            </p>
          ))}

          {appointments.map((appointment) => (
            <p key={appointment.id}>
              Appointment Reminder: {appointment.doctor} on {appointment.date}
            </p>
          ))}
        </>
      )}
    </section>
  );
}

export default Notification;