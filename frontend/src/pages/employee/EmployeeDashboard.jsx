import React, { useState, useEffect } from "react";
import { useAuth } from "../../auth/AuthContext";
import api from "../../api/api";
import RequestTable from "../../components/RequestTable";
import { useNavigate } from "react-router-dom";
import "../../css/EmployeeDashboard.css";

const EmployeeDashboard = () => {
  const { user, logout } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchRequests = async () => {
    try {
      const res = await api.get("/outpass/my-requests");
      setRequests(res.data);
    } catch (err) {
      console.error("Failed to fetch requests:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  return (
    <div className="employee-dashboard">
      <div className="container-fluid d-flex justify-content-center">
        <div className="dashboard-wrapper">

          {/* Header */}
          <div className="dashboard-header d-flex flex-wrap justify-content-between align-items-center px-3 px-md-4">
            <img src="banner.png" className="dashboard-logo" alt="logo" />

            <div className="d-flex gap-2">
              {/* Apply Outpass */}
              <button
                className="btn btn-primary"
                onClick={() => navigate("/outpass/new")}
              >
                Apply Outpass
              </button>

              <button
                className="btn logout-btn"
                style={{ backgroundColor: "#F9A4A4" }}
                onClick={() => {
                  logout();
                  navigate("/");
                }}
              >
                Logout
              </button>
            </div>
          </div>

          {/* Main Card */}
          <div className="dashboard-card">
            <h2 className="welcome-text text-center text-md-start">
              Welcome, {user?.name}
            </h2>

            {loading ? (
              <p className="text-center">Loading requests...</p>
            ) : (
              <RequestTable requests={requests} />
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
