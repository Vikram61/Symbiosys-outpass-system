const express = require("express");
const OutpassRequest = require("../models/OutpassRequest");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");
const Employee = require("../models/Employee");

const router = express.Router();

/**
 * CREATE OUTPASS / LEAVE REQUEST
 * EMPLOYEE
 */
router.post("/", protect, authorize("employee", "teamLead"), async (req, res) => {
  try {
    const {
      requestType,
      reason,
      outTime,
      inTime,
      fromDate,
      toDate,
      teamLeadId,
      teamLeadName,
    } = req.body;

    const employee = await Employee.findById(req.employee.id);
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    const isTeamLead = employee.role === "teamLead";

    // 🔒 Validations
    if (!requestType || !reason) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    if (requestType === "SAME_DAY") {
      if (!outTime || !inTime) {
        return res.status(400).json({ message: "Out & In time required" });
      }
      if (new Date(inTime) <= new Date(outTime)) {
        return res.status(400).json({ message: "Invalid time range" });
      }
    }

    if (requestType === "LEAVE") {
      if (!fromDate || !toDate) {
        return res.status(400).json({ message: "From & To date required" });
      }
      if (new Date(toDate) < new Date(fromDate)) {
        return res.status(400).json({ message: "Invalid date range" });
      }
    }

    const request = await OutpassRequest.create({
      employee: employee._id,
      empID: employee.empID,
      employeeName: employee.name,
      designation: employee.designation,
      requestType,
      reason,
      createdByRole: employee.role,

      outTime: requestType === "SAME_DAY" ? outTime : null,
      inTime: requestType === "SAME_DAY" ? inTime : null,
      fromDate: requestType === "LEAVE" ? fromDate : null,
      toDate: requestType === "LEAVE" ? toDate : null,

      // 🔥 AUTO TL LOGIC
      teamLead: isTeamLead ? employee._id : teamLeadId,
      teamLeadName: isTeamLead ? employee.name : teamLeadName,
      teamLeadStatus: isTeamLead ? "approved" : "pending",
      teamLeadActionAt: isTeamLead ? new Date() : null,

      hrStatus: "pending",
      finalStatus: "pending",
    });

    res.status(201).json(request);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Outpass request failed" });
  }
});


/**
 * EMPLOYEE – VIEW OWN REQUESTS
 */
router.get("/my-requests", protect, authorize("employee"), async (req, res) => {
  try {
    const requests = await OutpassRequest.find({
      employee: req.employee.id,
    }).sort({ createdAt: -1 });

    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch requests" });
  }
});

/**
 * TEAM LEAD – APPROVE / REJECT
 */
router.put(
  "/teamLead/:id",
  protect,
  authorize("teamLead"),
  async (req, res) => {
    try {
      const { status, comment } = req.body;
      const request = await OutpassRequest.findById(req.params.id);
      if (request.createdByRole === "teamLead") {
  return res.status(403).json({
    message: "Team Lead cannot approve their own request",
  });
}
      if (
        !request ||
        request.teamLeadStatus !== "pending" ||
        request.teamLead.toString() !== req.employee.id
      ) {
        return res.status(404).json({ message: "Request not found" });
      }

      if (!["approved", "rejected"].includes(status)) {
        return res.status(400).json({ message: "Invalid status" });
      }

      request.teamLeadStatus = status;
      request.teamLeadComment = comment || "";
      request.teamLeadActionAt = new Date();

      if (status === "rejected") {
        request.finalStatus = "rejected";
      }

      await request.save();

      const io = req.app.get("io");
      io.to(request.employee.toString()).emit("outpassUpdated", {
        requestId: request._id,
        stage: "teamLead",
        teamLeadStatus: request.teamLeadStatus,
        finalStatus: request.finalStatus,
        message:
          status === "approved"
            ? "Your request was approved by Team Lead"
            : "Your request was rejected by Team Lead",
      });

      res.json(request);
    } catch (err) {
      res.status(500).json({ message: "Team Lead update failed" });
    }
  }
);

/**
 * HR – FINAL APPROVAL
 */
router.put("/hr/:id", protect, authorize("hr"), async (req, res) => {
  try {
    const { status, comment } = req.body;
    const request = await OutpassRequest.findById(req.params.id);

    if (
      !request ||
      request.teamLeadStatus !== "approved" ||
      request.hrStatus !== "pending"
    ) {
      return res.status(400).json({ message: "Invalid request state" });
    }

    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    request.hr = req.employee.id;
    request.hrName = req.employee.name;
    request.hrStatus = status;
    request.hrComment = comment || "";
    request.hrActionAt = new Date();
    request.finalStatus = status;

    await request.save();

    const io = req.app.get("io");
    io.to(request.employee.toString()).emit("outpassUpdated", {
      requestId: request._id,
      stage: "hr",
      hrStatus: request.hrStatus,
      finalStatus: request.finalStatus,
      message:
        status === "approved"
          ? "Your request was approved by HR"
          : "Your request was rejected by HR",
    });

    res.json(request);
  } catch (err) {
    res.status(500).json({ message: "HR update failed" });
  }
});

/**
 * TEAM LEAD – VIEW REQUESTS
 */
router.get("/teamLead", protect, authorize("teamLead"), async (req, res) => {
  try {
    const requests = await OutpassRequest.find({
      teamLead: req.employee.id,
    }).sort({ createdAt: -1 });

    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch team lead requests" });
  }
});

/**
 * HR – VIEW REQUESTS
 */
router.get("/hr", protect, authorize("hr"), async (req, res) => {
  try {
    const requests = await OutpassRequest.find({
      teamLeadStatus: "approved",
    }).sort({ createdAt: -1 });

    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch HR requests" });
  }
});

/**
 * EMPLOYEE – GET TEAM LEADS
 */
router.get("/team-leads", protect, authorize("employee"), async (req, res) => {
  try {
    const teamLeads = await Employee.find({ role: "teamLead" }).select(
      "_id name"
    );
    res.json(teamLeads);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch team leads" });
  }
});

module.exports = router;
