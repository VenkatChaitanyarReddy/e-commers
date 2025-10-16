import { useState } from "react";
import { Login } from "../Authentication/Login";
import { Signup } from "../Authentication/Signup";

export const Userform = () => {
  const [form, setForm] = useState("");

  return (
    <section
      className="d-flex align-items-center justify-content-center py-5"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
        overflowY: "auto",
      }}
    >
      <div className="container">
        <div className="row justify-content-center align-items-center">
          <div className="col-lg-6 text-center mb-4 mb-lg-0">
            <img
              src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-login-form/draw2.webp"
              className="img-fluid"
              alt="Illustration"
              style={{ maxHeight: "400px" }}
            />
          </div>
          <div className="col-lg-5">
            <div
              className="card shadow-lg border-0 rounded-4 p-4"
              style={{
                background: "#fff",
                maxHeight: "90vh",
                overflowY: "auto",
              }}
            >
              <h2 className="text-center mb-4 fw-bold text-primary">
                Welcome Back 👋
              </h2>
              <p className="text-center text-muted mb-4">
                Please choose an option to continue
              </p>

              <div className="d-flex justify-content-center">
                <button
                  className={`btn btn-lg mx-2 px-4 ${
                    form === "login" ? "btn-primary" : "btn-outline-primary"
                  }`}
                  style={{ borderRadius: "30px", transition: "0.3s" }}
                  onClick={() => setForm("login")}
                >
                  Login
                </button>
                <button
                  className={`btn btn-lg mx-2 px-4 ${
                    form === "signup" ? "btn-primary" : "btn-outline-primary"
                  }`}
                  style={{ borderRadius: "30px", transition: "0.3s" }}
                  onClick={() => setForm("signup")}
                >
                  Signup
                </button>
              </div>
              <div className="">
                {form.toLowerCase() === "login" ? (
                  <Login />
                ) : form.toLowerCase() === "signup" ? (
                  <Signup />
                ) : (
                  <p className="text-center text-muted">
                    👆 Select <strong>Login</strong> or <strong>Signup</strong>{" "}
                    to get started
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
