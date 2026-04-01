import ActionButtons from "./ActionButtons";

/* ===== Date Helpers ===== */
const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const formatDateTime = (value) =>
  new Date(value).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });

const getDurationContent = (req) => {
  if (req.requestType === "SAME_DAY") {
    return (
      <>
        <div>
          <strong>Out:</strong> {formatDateTime(req.outTime)}
        </div>
        <div>
          <strong>In:</strong> {formatDateTime(req.inTime)}
        </div>
      </>
    );
  }

  return (
    <>
      <div>
        <strong>From:</strong> {formatDate(req.fromDate)}
      </div>
      <div>
        <strong>To:</strong> {formatDate(req.toDate)}
      </div>
      <small className="text-muted">
        {req.leaveDays} day(s)
      </small>
    </>
  );
};

const TeamLeadTable = ({ requests, onActionComplete }) => {
  if (!requests.length) {
    return <p className="text-center mt-4">No pending requests.</p>;
  }

  return (
    <div className="table-wrapper">
      <div className="table-responsive">
        <table className="custom-table table table-striped">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Designation</th>
              <th>Type</th>
              <th>Reason</th>
              <th>Duration</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {requests.map((req) => (
              <tr key={req._id}>
                <td data-label="Employee">{req.employeeName}</td>

                <td data-label="Designation">{req.designation}</td>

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

                <td data-label="Reason" className="text-wrap">
                  {req.reason}
                </td>

                <td data-label="Duration">
                  {getDurationContent(req)}
                </td>

               <td>
  {req.createdByRole === "teamLead" ? (
    <span className="status approved">AUTO-APPROVED</span>
  ) : req.teamLeadStatus === "pending" ? (
    <ActionButtons
      requestId={req._id}
      role="teamLead"
      onActionComplete={onActionComplete}
    />
  ) : (
    <span className={`status ${req.teamLeadStatus}`}>
      {req.teamLeadStatus.toUpperCase()}
    </span>
  )}
</td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TeamLeadTable;
