const RequestTable = ({ requests = [] }) => {
  if (requests.length === 0) {
    return <p>No outpass requests found.</p>;
  }

  const getDurationText = (req) => {
    if (req.requestType === "SAME_DAY") {
      return `${new Date(req.outTime).toLocaleString()} → ${new Date(
        req.inTime
      ).toLocaleString()}`;
    }
    return `${new Date(req.fromDate).toDateString()} → ${new Date(
      req.toDate
    ).toDateString()}`;
  };

  return (
    <div className="table-responsive mt-4">
      <table className="table table-striped text-center bg-white align-middle">
        <thead className="table-light">
          <tr>
            <th>Type</th>
            <th>Duration</th>
            <th>Reason</th>
            <th>Team Lead</th>
            <th>TL Status</th>
            <th>HR Status</th>
            <th>Final Status</th>
          </tr>
        </thead>

        <tbody>
          {requests.map((req) => (
            <tr key={req._id}>
              <td>
                <span
                  className={`badge ${
                    req.requestType === "LEAVE"
                      ? "bg-warning"
                      : "bg-info"
                  }`}
                >
                  {req.requestType}
                </span>
              </td>

              <td>
                {getDurationText(req)}
                {req.requestType === "LEAVE" && (
                  <div className="text-muted small">
                    {req.leaveDays} day(s)
                  </div>
                )}
              </td>

              <td className="text-start">{req.reason}</td>
              <td>{req.teamLeadName || "-"}</td>
              <td>{req.teamLeadStatus}</td>
              <td>{req.hrStatus}</td>

              <td
                className={`fw-bold ${
                  req.finalStatus === "approved"
                    ? "text-success"
                    : req.finalStatus === "rejected"
                    ? "text-danger"
                    : "text-warning"
                }`}
              >
                {req.finalStatus.toUpperCase()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RequestTable;
