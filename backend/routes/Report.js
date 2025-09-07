import { Router } from "express";
import Report from "../models/Report.js";
import mongoose from "mongoose";
import { requireAuth } from "../middleware/authenctication.js";

const REPORTROUTER = Router();

REPORTROUTER.post("/:id", requireAuth, async function (req, res) {
  try {
    let { id } = req.params;

    if (!id) return res.status(400).json({ error: "quote id is required" });

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "invalid quote ID" });
    }

    if (!req.body) return res.status(403).json({ error: "body is required" });

    let { report_description } = req.body;

    if (!report_description)
      return res.status(400).json({ error: "report description required" });

    let report_user_id = req.user._id;

    if (!report_user_id)
      return res.status(400).json({ error: "user id not found, login first" });

    let newReport = await Report.create({
      report_description,
      report_user_id,
      report_quote_id: id,
      report_review_flag: false,
    });

    res.status(200).json({ msg: "report added", newReport });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "server error", error });
  }
});

REPORTROUTER.get("/", requireAuth, async function (req, res) {
  try {
    if (req.user.role !== "admin") {
      return res
        .status(403)
        .json({ error: "you are not authorized to access reports" });
    }

    let reports = await Report.find().populate("report_quote_id");

    if (!reports || reports.length === 0) {
      return res.status(404).json({ msg: "No reports found" });
    }

    res.status(200).json(reports);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "server error", error });
  }
});

REPORTROUTER.patch("/:id", requireAuth, async function (req, res) {
  try {
    let { id } = req.params;

    if (!id) return res.status(400).json({ error: "quote id is required" });

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "invalid quote ID" });
    }

    if (!req.body) return res.status(403).json({ error: "body is required" });

    if (req.user.role !== "admin") {
      return res
        .status(403)
        .json({ error: "you are not authorized to access reports" });
    }

    let {report_review_flag} = req.body;


    let updatedReport = await Report.findByIdAndUpdate(id, {report_review_flag});

    res.status(200).json({msg:"report updated", updatedReport});
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "server error", error });
  }
});

export default REPORTROUTER;
