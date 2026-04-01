import React from "react";
import "../css/OutpassSlip.css";

const OutpassSlip = ({ request, onClose }) => {
  if (!request) return null;

  const handlePrint = () => {
    const printWindow = window.open("", "_blank", "width=800,height=600");
    const slipContent = document.querySelector(".outpass-slip").innerHTML;

    printWindow.document.write(`
      <html>
        <head>
          <title>Outpass Slip</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              padding: 30px;
              margin: 0;
            }
            h2 {
              text-align: center;
            }
            p {
              font-size: 15px;
              margin: 8px 0;
            }
            img {
              display: block;
              margin: 0 auto;
              max-width: 100%;
            }
            .no-print {
              display: none;
            }
          </style>
        </head>
        <body>
          ${slipContent}
        </body>
      </html>
    `);

    printWindow.document.close();
    printWindow.focus();

    // Wait for image to load before printing
    printWindow.onload = () => {
      printWindow.print();
      printWindow.close();
    };
  };

  return (
    <div className="print-container">
      <div className="outpass-slip">
        <div className="header d-flex justify-content-center">
          <img src="banner.png" className="img-fluid" alt="" />
        </div>
        <h2 style={{ textAlign: "center" }}>Outpass Approval Slip</h2>

        <p><strong>Employee:</strong> {request.employeeName}</p>
        <p><strong>Designation:</strong> {request.designation}</p>
        <p><strong>Type:</strong> {request.requestType=== "SAME_DAY"?"SAME DAY":"LEAVE"}</p>
        <p><strong>Reason:</strong> {request.reason}</p>
        <p><strong>Team Lead:</strong> {request.teamLeadName}</p>
        <p><strong>HR Status:</strong> APPROVED</p>

        <div className="no-print mt-3 text-center">
          <button className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
          <button className="btn btn-primary ms-2" onClick={handlePrint}>
            Print
          </button>
        </div>
      </div>
    </div>
  );
};

export default OutpassSlip;