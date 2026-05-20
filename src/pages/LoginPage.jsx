import Login from "../components/Login";

function LoginPage({ setUser }) {
  return (
    <main className="container">
      <Login setUser={setUser} />
    </main>
  );
}

export default LoginPage;