import "./App.css";
import { useState } from "react";

function App() {
  const [view, setView] = useState("login"); 

  return (
    <div className="login-container">
      {/* Left Side */}
      <div className="login-left">
        <div className="quote">
          {/* <p>“Simply all the tools that my team and I need.”</p> */}
          {/* <span>— Karen Yue</span> */}
        </div>
      </div>

      {/* Right Side */}
      <div className="login-right">
        <h2>ABES Hostel Tracker</h2>
        <p className="subtitle">
          Smart platform to manage hostel activities at ABES Engineering College
        </p>

        {/* ================= LOGIN FORM ================= */}
        {view === "login" && (
          <form className="login-form">
            <label>Email</label>
            <input type="email" placeholder="alex.jordan@gmail.com" />

            <label>Password</label>
            <input type="password" placeholder="••••••••" />

            <div className="options">
              <span
                style={{ color: "blue", cursor: "pointer" }}
                onClick={() => setView("forgot")}
              >
                Forgot password?
              </span>

              <div className="remember">
                <input type="checkbox" />
                <span>Remember</span>
              </div>
            </div>

            <button className="login-btn">Log in</button>

            <div className="or">OR</div>

            <button className="google-btn">
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="google"
              />
              Continue with Google
            </button>

            <button className="google-btn">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="#0A66C2"
              >
                <path d="M4.98 3.5C4.98 4.88 3.86 6 2.48 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM0 24h5V7H0v17zM7.5 7h4.8v2.3h.1c.7-1.3 2.4-2.7 4.9-2.7 5.2 0 6.7 3.4 6.7 7.8V24h-5v-8.5c0-2-.04-4.6-2.8-4.6-2.8 0-3.2 2.2-3.2 4.4V24h-5V7z" />
              </svg>
              Continue with LinkedIn
            </button>

            <p className="signup">
              Don’t have an account?{" "}
              <span
                style={{ color: "blue", cursor: "pointer" }}
                onClick={() => setView("signup")}
              >
                Sign up
              </span>
            </p>
          </form>
        )}

        {/* ================= SIGNUP FORM ================= */}
        {view === "signup" && (
          <form className="login-form">
            <label>Full Name</label>
            <input type="text" placeholder="Alex Jordan" />

            <label>Email</label>
            <input type="email" placeholder="alex.jordan@gmail.com" />

            <label>Password</label>
            <input type="password" placeholder="••••••••" />

            <label>Confirm Password</label>
            <input type="password" placeholder="••••••••" />

            <button className="login-btn">Sign Up</button>

            <p className="signup">
              Already have an account?{" "}
              <span
                style={{ color: "blue", cursor: "pointer" }}
                onClick={() => setView("login")}
              >
                Log in
              </span>
            </p>
          </form>
        )}

        {/* ================= FORGOT PASSWORD FORM ================= */}
        {view === "forgot" && (
          <form className="login-form">
            <label>Email</label>
            <input type="email" placeholder="alex.jordan@gmail.com" />

            <button className="login-btn">Send Reset Link</button>

            <p className="signup">
              Remembered your password?{" "}
              <span
                style={{ color: "blue", cursor: "pointer" }}
                onClick={() => setView("login")}
              >
                Log in
              </span>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

export default App;
