import Hero from "../components/Hero";

function Home() {
  return (
    <>
      <Hero />

      <section className="container">
        <div className="card">
          <h2>About HealthSync</h2>
          <p>
            HealthSync is a simple React healthcare management system. It helps
            users manage patient details, medicines, appointments, and lab
            reports using reusable React components.
          </p>
        </div>
      </section>
    </>
  );
}

export default Home;