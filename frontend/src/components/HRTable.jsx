import { useState } from "react";
import ActionButtons from "./ActionButtons";
import { getDurationContent } from "../utils/dateHelpers";
import OutpassSlip from "./OutpassSlip";

const HRTable = ({ requests, onActionComplete }) => {
  const [printRequest, setPrintRequest] = useState(null);

  if (!requests.length) {
    return <p className="text-center mt-4">No pending HR requests.</p>;
  }

  return (
    <>
      <div className="table-wrapper">
        <div className="table-responsive">
          <table className="custom-table table table-striped align-middle">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Designation</th>
                <th>Type</th>
                <th>Reason</th>
                <th>Duration</th>
                <th>Team Lead</th>
                <th>TL Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {requests.map((req) => (
                <tr key={req._id}>
                  {/* Employee */}
                  <td data-label="Employee">
                    <div className="fw-semibold">{req.employeeName}</div>

                    {req.createdByRole === "teamLead" && (
                      <span className="badge bg-secondary mt-1">
                        TL Request
                      </span>
                    )}
                  </td>

                  <td data-label="Designation">{req.designation}</td>

                  {/* Request Type */}
                  <td data-label="Type">
                    <span
                      className={`badge ${
                        req.requestType === "LEAVE"
                          ? "bg-warning text-dark"
                          : "bg-info"
                      }`}
                    >
                      {req.requestType}
                    </span>
                  </td>

                  <td data-label="Reason" className="text-start">
                    {req.reason}
                  </td>

                  {/* Duration */}
                  <td data-label="Duration">
                    {getDurationContent(req)}
                  </td>

                  {/* Team Lead */}
                  <td data-label="Team Lead">
                    {req.teamLeadName || "-"}
                  </td>

                  {/* TL Status */}
                  <td data-label="TL Status">
                    <span className={`status-badge ${req.teamLeadStatus}`}>
                      {req.teamLeadStatus.toUpperCase()}
                    </span>
                  </td>

                  {/* HR Action */}
                  <td data-label="Action">
                    {req.hrStatus === "pending" ? (
                      <ActionButtons
                        requestId={req._id}
                        role="hr"
                        onActionComplete={onActionComplete}
                      />
                    ) : (
                      <div className="d-flex flex-column gap-1 align-items-center">
                        <span className={`status-badge ${req.hrStatus}`}>
                          {req.hrStatus.toUpperCase()}
                        </span>

                        {req.hrStatus === "approved" && (
                          <button
                            className="btn btn-outline-primary btn-sm"
                            onClick={() => setPrintRequest(req)}
                          >
                            Print
                          </button>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* PRINT SLIP */}
      {printRequest && (
        <OutpassSlip
          request={printRequest}
          onClose={() => setPrintRequest(null)}
        />
      )}
    </>
  );
};

export default HRTable;
