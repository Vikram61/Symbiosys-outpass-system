import React, { useState, useEffect } from "react";
import api from "../api/api";
import "../css/EmployeeDashboard.css";
import { useAuth } from "../auth/AuthContext";
const OutpassForm = ({ onSuccess }) => {
  const {user} = useAuth();
  const isTeamLead = user?.role === "teamLead";
  const [form, setForm] = useState({
    requestType: "SAME_DAY", // SAME_DAY | LEAVE
    reason: "",
    outTime: "",
    inTime: "",
    fromDate: "",
    toDate: "",
    teamLeadId: "",
    teamLeadName: ""
  });

  const [teamLeads, setTeamLeads] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchTeamLeads = async () => {
      try {
        const res = await api.get("/outpass/team-leads");
        setTeamLeads(res.data);
      } catch (err) {
        console.error("Failed to fetch team leads", err);
      }
    };
    fetchTeamLeads();
  }, []);

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleTeamLeadChange = (e) => {
    const selected = teamLeads.find((tl) => tl._id === e.target.value);

    setForm({
      ...form,
      teamLeadId: selected?._id || "",
      teamLeadName: selected?.name || ""
    });
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  setSubmitting(true);

  try {
    if (form.requestType === "SAME_DAY") {
      if (new Date(form.inTime) <= new Date(form.outTime)) {
        alert("In Time must be after Out Time");
        setSubmitting(false);
        return;
      }
    }

    if (form.requestType === "LEAVE") {
      if (new Date(form.toDate) < new Date(form.fromDate)) {
        alert("To Date cannot be before From Date");
        setSubmitting(false);
        return;
      }
    }

    await api.post("/outpass", {
      requestType: form.requestType,
      reason: form.reason,
      outTime: form.requestType === "SAME_DAY" ? form.outTime : null,
      inTime: form.requestType === "SAME_DAY" ? form.inTime : null,
      fromDate: form.requestType === "LEAVE" ? form.fromDate : null,
      toDate: form.requestType === "LEAVE" ? form.toDate : null,
      teamLeadId: isTeamLead ? null : form.teamLeadId,
      teamLeadName: isTeamLead ? null : form.teamLeadName,
    });

    onSuccess();

    setForm({
      requestType: "SAME_DAY",
      reason: "",
      outTime: "",
      inTime: "",
      fromDate: "",
      toDate: "",
      teamLeadId: "",
      teamLeadName: ""
    });

  } catch (err) {
    console.error("Failed to submit outpass", err);
  } finally {
    setSubmitting(false);
        setForm({
      requestType: "SAME_DAY",
      reason: "",
      outTime: "",
      inTime: "",
      fromDate: "",
      toDate: "",
      teamLeadId: "",
      teamLeadName: ""
    });

  }
};


  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-10 col-lg-8 col-xl-6">
          <form
            onSubmit={handleSubmit}
            className="outpass-form p-4 shadow rounded bg-white"
          >
            {/* Request Type */}
            <div className="row mb-4">
              <label className="col-12 col-md-4 text-md-end fw-bold">
                Request Type
              </label>
              <div className="col-12 col-md-8 d-flex gap-4">
                <div className="form-check">
                  <input
                    type="radio"
                    className="form-check-input"
                    name="requestType"
                    value="SAME_DAY"
                    checked={form.requestType === "SAME_DAY"}
                    onChange={handleFormChange}
                  />
                  <label className="form-check-label">
                    Same Day Outpass
                  </label>
                </div>

                <div className="form-check">
                  <input
                    type="radio"
                    className="form-check-input"
                    name="requestType"
                    value="LEAVE"
                    checked={form.requestType === "LEAVE"}
                    onChange={handleFormChange}
                  />
                  <label className="form-check-label">
                    Leave (1+ days)
                  </label>
                </div>
              </div>
            </div>

            {/* Conditional Fields */}
            {form.requestType === "SAME_DAY" && (
              <>
                <div className="row mb-3">
                  <label className="col-12 col-md-4 text-md-end">
                    Out Time
                  </label>
                  <div className="col-12 col-md-8">
                    <input
                      type="datetime-local"
                      name="outTime"
                      className="form-control"
                      value={form.outTime}
                      onChange={handleFormChange}
                      required
                    />
                  </div>
                </div>

                <div className="row mb-3">
                  <label className="col-12 col-md-4 text-md-end">
                    In Time
                  </label>
                  <div className="col-12 col-md-8">
                    <input
                      type="datetime-local"
                      name="inTime"
                      className="form-control"
                      value={form.inTime}
                      onChange={handleFormChange}
                      required
                    />
                  </div>
                </div>
              </>
            )}

            {form.requestType === "LEAVE" && (
              <>
                <div className="row mb-3">
                  <label className="col-12 col-md-4 text-md-end">
                    From Date
                  </label>
                  <div className="col-12 col-md-8">
                    <input
                      type="date"
                      name="fromDate"
                      className="form-control"
                      value={form.fromDate}
                      onChange={handleFormChange}
                      required
                    />
                  </div>
                </div>

                <div className="row mb-3">
                  <label className="col-12 col-md-4 text-md-end">
                    To Date
                  </label>
                  <div className="col-12 col-md-8">
                    <input
                      type="date"
                      name="toDate"
                      className="form-control"
                      value={form.toDate}
                      onChange={handleFormChange}
                      required
                    />
                  </div>
                </div>
              </>
            )}

            {/* Reason */}
            <div className="row mb-3">
              <label className="col-12 col-md-4 text-md-end">
                Reason
              </label>
              <div className="col-12 col-md-8">
                <textarea
                  name="reason"
                  className="form-control"
                  rows="3"
                  value={form.reason}
                  onChange={handleFormChange}
                  required
                />
              </div>
            </div>

            {/* Team Lead */}
            {/* Team Lead */}
{/* Team Lead (ONLY for employees) */}
{!isTeamLead && (
  <div className="row mb-4 align-items-center">
    <label className="col-12 col-md-4 text-md-end fw-bold">
      Team Lead
    </label>

    <div className="col-12 col-md-8">
      <select
        className="form-select"
        value={form.teamLeadId}
        onChange={handleTeamLeadChange}
        required
      >
        <option value="" disabled>
          Select Team Lead
        </option>

        {teamLeads.length === 0 ? (
          <option disabled>Loading team leads...</option>
        ) : (
          teamLeads.map((tl) => (
            <option key={tl._id} value={tl._id}>
              {tl.name}
            </option>
          ))
        )}
      </select>
    </div>
  </div>
)}



            {/* Submit */}
            <div className="text-center">
              <button
                type="submit"
                className="btn btn-success px-4"
                disabled={submitting}
              >
                {submitting ? "Submitting..." : "Submit"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default OutpassForm;
