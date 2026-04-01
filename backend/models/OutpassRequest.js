const mongoose = require("mongoose");

const outpassRequestSchema = new mongoose.Schema(
  {
    employee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      required: true,
    },

    empID: {
      type: String,
      required: true,
    },

    employeeName: {
      type: String,
      required: true,
    },

    designation: {
      type: String,
      required: true,
    },

    
    requestType: {
      type: String,
      enum: ["SAME_DAY", "LEAVE"],
      required: true,
      default: "SAME_DAY",
    },

    requestDate: {
      type: Date,
      default: Date.now,
    },

    reason: {
      type: String,
      required: true,
    },


    outTime: {
      type: Date,
      required: function () {
        return this.requestType === "SAME_DAY";
      },
    },

    inTime: {
      type: Date,
      required: function () {
        return this.requestType === "SAME_DAY";
      },
    },


    fromDate: {
      type: Date,
      required: function () {
        return this.requestType === "LEAVE";
      },
    },

    toDate: {
      type: Date,
      required: function () {
        return this.requestType === "LEAVE";
      },
    },

    
    teamLead: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      default: null,
    },

    teamLeadName: {
      type: String,
      default: null,
    },

    teamLeadStatus: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },

    teamLeadComment: {
      type: String,
      default: "",
    },

    teamLeadActionAt: {
      type: Date,
      default: null,
    },

    hr: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      default: null,
    },

    hrName: {
      type: String,
      default: null,
    },

    hrStatus: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },

    hrComment: {
      type: String,
      default: "",
    },

    hrActionAt: {
      type: Date,
      default: null,
    },

    finalStatus: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true, toJSON: { virtuals: true },
    toObject: { virtuals: true } }
);

outpassRequestSchema.virtual("leaveDays").get(function () {
  if (
    this.requestType !== "LEAVE" ||
    !this.fromDate ||
    !this.toDate
  )
    return 0;

  const diff = this.toDate - this.fromDate;
  return Math.floor(diff / (1000 * 60 * 60 * 24)) + 1;
});

module.exports = mongoose.model("OutpassRequest", outpassRequestSchema);
