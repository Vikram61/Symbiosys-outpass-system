import { useState } from "react";
import api from '../api/api';

const ActionButtons = ({ requestId,role, onActionComplete }) => {
  const [loading, setLoading] = useState(false);

  const handleAction = async (status) => {
    if (!role) {
      console.error("Role not provided to ActionButtons");
      return;
    }

    try {
      await api.put(`/outpass/${role}/${requestId}`, { status });
      onActionComplete();
    } catch (err) {
      console.error("Action failed", err);
      alert("Action failed. Please try again.");
    }
  };

  return (
    <div className="action-group">
      <button
        className="pill accept"
        disabled={loading}
        onClick={() => handleAction("approved")}
      >
        Accept
      </button>

      <button
        className="pill reject"
        disabled={loading}
        onClick={() => handleAction("rejected")}
      >
        Reject
      </button>
    </div>
  );
};

export default ActionButtons;
