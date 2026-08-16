function Login() {
  return (
    <div className="simple-page">

      <div className="auth-card">

        <h1>Welcome Builder 👋</h1>

        <p>Sign in to continue your AWS journey.</p>

        <input
          type="email"
          placeholder="Email address"
        />

        <input
          type="password"
          placeholder="Password"
        />

        <button>
          Sign In
        </button>

      </div>

    </div>
  );
}

export default Login;