import Attendance from "../models/Attendance.js";
import mongoose from "mongoose";

// Employee Check-In
export const createCheckIn = async (req, res) => {
  try {
    const today = new Date().toISOString().slice(0, 10);

    // Prevent duplicate check-in (if you store date as YYYY-MM-DD)
    const existing = await Attendance.findOne({
      userId: req.userId,
      date: today,
      checkOutTime: null,
    });

    if (existing) {
      return res.status(400).json({ message: "Already checked in today!" });
    }

    const newRec = await Attendance.create({
      userId: req.userId,
      date: today,
      checkInTime: new Date().toISOString(),
      status: "present",
    });

    // populate userId before returning so frontend can access name/employeeId
    await newRec.populate("userId", "name email employeeId");

    // return plain object and also attach `user` for convenience
    const obj = newRec.toObject();
    obj.user = obj.userId;

    res.json({ attendance: obj });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Employee Check-Out
export const createCheckOut = async (req, res) => {
  try {
    const { id, checkOutTime } = req.body;

    if (!id) return res.status(400).json({ message: "Missing record id" });

    const rec = await Attendance.findById(id);
    if (!rec) return res.status(404).json({ message: "Record not found" });

    rec.checkOutTime = checkOutTime;

    // Calculate total hours correctly
    const diffMs = new Date(checkOutTime) - new Date(rec.checkInTime);
    const diffHours = diffMs / (1000 * 60 * 60); // ms → hours

    rec.totalHours = Number(diffHours.toFixed(2));

    await rec.save();

    // populate before returning
    await rec.populate("userId", "name email employeeId");

    const obj = rec.toObject();
    obj.user = obj.userId;

    res.json({ attendance: obj });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Manager – Get attendance by date
export const getAttendanceByDate = async (req, res) => {
  try {
    const date = req.query.date;
    if (!date) return res.status(400).json({ message: "Missing date query" });

    const rows = await Attendance.find({ date }).populate(
      "userId",
      "name email employeeId"
    );

    // Convert to plain objects and attach `user` alias
    const out = rows.map((r) => {
      const o = r.toObject();
      o.user = o.userId; // convenience alias for frontend
      return o;
    });

    res.json({ rows: out });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Manager – Get ALL attendance
export const getAllAttendance = async (req, res) => {
  try {
    const rows = await Attendance.find().populate(
      "userId",
      "name email employeeId"
    );

    const out = rows.map((r) => {
      const o = r.toObject();
      o.user = o.userId;
      return o;
    });

    res.json({ rows: out });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
