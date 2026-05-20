import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">
      <h1>HealthSync</h1>
      <h2>Smart Healthcare Management System</h2>

      <p>
        Manage patient records, medicines, appointments, and lab reports in one
        simple React application.
      </p>

      <Link to="/login">
        <button>Get Started</button>
      </Link>
    </section>
  );
}

export default Hero;