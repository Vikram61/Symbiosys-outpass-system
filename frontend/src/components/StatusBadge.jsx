import React from 'react'

const StatusBadge = ({status}) => {
    let color = "#999";
    if(status==="approved") color="green";
    else if(status==="rejected") color="red";
    else if(status === "pending")color ="orange";
  return (
    <div>
      <span
       style={{
        padding: "4px 10px",
        borderRadius: "12px",
        backgroundColor: color,
        color: "white",
        fontSize: "12px",
        textTransform: "capitalize"
       }}
      >{status}</span>
    </div>
  )
}

export default StatusBadge
