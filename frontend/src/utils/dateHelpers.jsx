export const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export const formatTime = (value) =>
  new Date(value).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });

export const getDurationContent = (req) => {
  if (req.requestType === "SAME_DAY") {
    return (
      <>
        <div>
          <strong>Out:</strong> {formatTime(req.outTime)}
        </div>
        <div>
          <strong>In:</strong> {formatTime(req.inTime)}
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
