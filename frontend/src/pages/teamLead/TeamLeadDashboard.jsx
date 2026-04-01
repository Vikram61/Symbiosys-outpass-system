import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import api from "../../api/api";
import TeamLeadTable from "../../components/TeamLeadTable";
import "../../css/TeamLeadDashboard.css";

const TeamLeadDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRequests = async () => {
    try {
      const res = await api.get("/outpass/teamLead");
      setRequests(res.data);
    } catch (err) {
      console.error("Failed to fetch TL requests", err);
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
        <img src="banner.png" alt="Symbiosys" className="logo" />

        <div className="d-flex gap-2">
          {/* ✅ APPLY OUTPASS */}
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
      <div className="main-card">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="welcome-text">Welcome {user?.name}</h2>
        </div>

        {loading ? (
          <p>Loading requests...</p>
        ) : (
          <TeamLeadTable
            requests={requests}
            role="teamLead"
            onActionComplete={fetchRequests}
          />
        )}
      </div>
    </div>
  );
};

export default TeamLeadDashboard;
