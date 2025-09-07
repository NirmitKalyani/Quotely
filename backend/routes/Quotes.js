import { Router } from "express";
import Quote from "../models/Quote.js";
import Category from "../models/Category.js";
import Report from '../models/Report.js';
import { requireAuth } from "../middleware/authenctication.js";

const QUOTEROUTER = Router();

QUOTEROUTER.get("/", async function (req, res) {
  try {
    
    let allQuotes = await Quote.find({quote_isActive:true}).populate("quote_user_id");

    if(!allQuotes) return res.status(404).json({error:"quotes not found"});

    res.status(200).json({allQuotes});
  } catch (error) {
    console.log(error);
    res.status(500).json({error:"internal server error", error});
  }
})

QUOTEROUTER.post("/", requireAuth, async function (req, res) {
  try {
    let { quote_description, category_name } = req.body;

    if (!quote_description || !category_name) {
      return res
        .status(400)
        .json({ error: "description and category are required" });
    }

    const CATEGORY = await Category.findOne({
      category_name,
      category_isActive: true,
    });

    if (!CATEGORY) return res.status(404).json({ error: "category not found or inactive" });

    const NEWQUOTE = await Quote.create({
      quote_description,
      quote_category_id: CATEGORY._id,
      quote_user_id: req.user._id,
    });

    res.status(200).json({
      msg: "quote created",
      quote: NEWQUOTE,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "serevr error" });
  }
});

QUOTEROUTER.patch("/:id", requireAuth, async function (req, res) {
  try {
    let { id } = req.params;
    let { quote_description } = req.body;

    let quote = await Quote.findById(id);

    if (!quote || !quote.quote_isActive) {
      return res.status(404).json({ error: "quote not found or inactive" });
    }


    if (quote_description) quote.quote_description = quote_description;

    await quote.save();

    res.status(200).json({
      msg: "quote updated",
      quote,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "server error" });
  }
});

QUOTEROUTER.delete("/:id", requireAuth, async function (req, res) {
  try {
    let { id } = req.params;

    if(!id) return res.status(400).json({msg:"quote id is required"});

    const QUOTE = await Quote.findById(id);
    console.log(QUOTE);
    if (!QUOTE) {
      return res.status(404).json({ error: "quote not found or inactive" });
    }

    QUOTE.quote_isActive = false;
    QUOTE.save();

    res.status(200).json({msg:"quote delted"})
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "server error" });
  }
});

QUOTEROUTER.get("/reports/check/:id", requireAuth, async function (req, res) {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    const report = await Report.findOne({
      report_quote_id: id,
      report_user_id: userId,
      report_review_flag: false,
    });

    res.status(200).json({ hasReported: !!report });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "server error" });
  }
});

export default QUOTEROUTER;
