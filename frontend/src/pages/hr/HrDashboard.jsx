import React, { useEffect, useState } from "react";
import api from "../../api/api";
import { useAuth } from "../../auth/AuthContext";
import HRTable from "../../components/HRTable";
import { useNavigate } from "react-router-dom";
import '../../css/TeamLeadDashboard.css';

const HrDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRequests = async () => {
    try {
      const res = await api.get("/outpass/hr");
      setRequests(res.data);
    } catch (err) {
      console.error("Failed to fetch requests", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  return (
    <div className="container dashboard-page">
      {/* Top Bar */}
      <div className="top-bar d-flex justify-content-between align-items-center">
        <img src="/banner.png" alt="Company Logo" className="logo" />

        <button
          style={{backgroundColor:"#F9A4A4"}}
          className="btn logout-btn"
          onClick={() => {
            logout();
            navigate("/");
          }}
        >
          Logout
        </button>
      </div>

      {/* Main Card */}
      <div className="main-card">
        <div className="d-flex justify-content-between align-items-start mb-4">
          <h2 className="welcome-text">Welcome {user?.name}</h2>
        </div>

        {loading ? (
          <p>Loading requests...</p>
        ) : (
          <HRTable
            requests={requests}
            onActionComplete={fetchRequests}
          />
        )}
      </div>
    </div>
  );
};

export default HrDashboard;
