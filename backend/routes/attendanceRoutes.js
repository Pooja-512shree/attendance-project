// routes/attendanceRoutes.js
import express from "express";
import {
  createCheckIn,
  createCheckOut,
  getAttendanceByDate,
  getAllAttendance
} from "../controllers/attendanceController.js";
import { protect, onlyManager } from "../middleware/authMiddleware.js";

const router = express.Router();

// Employee – check in
router.post("/checkin", protect, createCheckIn);

// Employee – check out
router.post("/checkout", protect, createCheckOut);

// Employee – get own attendance
router.get("/me", protect, async (req, res) => {
  try {
    const rows = await import("../models/Attendance.js").then(m =>
      m.default.find({ userId: req.userId })
    );
    res.json({ rows });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Manager – get attendance by date
router.get("/bydate", protect, onlyManager, getAttendanceByDate);

// Manager – get all records
router.get("/", protect, onlyManager, getAllAttendance);

export default router;
