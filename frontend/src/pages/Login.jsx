import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import "../css/Login.css";

const Login = () => {
  const [form, setForm] = useState({
    empID: "",
    password: ""
  });

  const { login, user, loading } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(form);
    } catch (err) {
      alert("Invalid Employee ID or Password");
    }
  };

  // 🔐 ROLE-BASED REDIRECT (SAFE & CORRECT)
  useEffect(() => {
    if (loading || !user) return;

    if (user.role === "employee") navigate("/employee");
    else if (user.role === "teamLead") navigate("/teamLead");
    else if (user.role === "hr") navigate("/hr");
  }, [user, loading, navigate]);

  return (
    <div className="container p-0">
      {/* Header */}
      <div className="row g-0 align-items-center header-bg">
        <div className="col-auto">
          <img src="banner.png" style={{width:"150px"}} className="img-fluid header-img" alt="Banner" />
        </div>
      </div>

      {/* Login Card */}
      <div className="row justify-content-center mt-4">
        <div className="col-lg-8 col-md-10">
          <form onSubmit={handleSubmit} className="card-bg p-5">
            <h1 className="mb-4">Login</h1>

            <div className="mb-4">
              <label className="form-label fs-5">Employee ID</label>
              <input
                type="text"
                className="form-control input-box"
                name="empID"
                value={form.empID}
                onChange={handleChange}
                placeholder="Enter Employee ID"
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label fs-5">Password</label>
              <input
                type="password"
                className="form-control input-box"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter Password"
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-signin w-100 text-white"
              style={{ backgroundColor: "#279A27" }}
            >
              Log In
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
