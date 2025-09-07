import { Router } from "express";
import mongoose from "mongoose";
import Quote from "../models/Quote.js";
import Comment from "../models/Comment.js";
import { requireAuth } from "../middleware/authenctication.js";

const COMMENTROUTER = Router();

COMMENTROUTER.post("/", requireAuth, async function (req, res) {
  try {
    let { comment_description, comment_quote_id } = req.body;

    let comment_user_id = req.user._id;

    if (!comment_user_id)
      return res.status(400).json({ error: "user not logged in" });

    if (!comment_description || !comment_quote_id) {
      return res.status(400).json({ errro: "comment details required" });
    }

    if (!mongoose.Types.ObjectId.isValid(comment_quote_id)) {
      return res.status(400).json({ error: "invalid quote ID format" });
    }

    let getQuote = await Quote.findById(comment_quote_id);
    if (!getQuote)
      return res
        .status(400)
        .json({ error: "quote not found where you want to comment" });

    const NEWCOMMENT = await Comment.create({
      comment_description,
      comment_user_id,
      comment_quote_id,
    });

    res.status(200).json({ msg: "comment added", NEWCOMMENT });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "server error", error });
  }
});

COMMENTROUTER.get("/:id", async function (req, res) {
  try {
    let { id } = req.params;

    if (!id) return res.status(400).json({ error: "quote id is required" });

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "invalid quote ID format" });
    }

    let commetnsOfTheQuote = await Comment.find({
      comment_quote_id: id,
      comment_isActive:true
    }).populate("comment_user_id");

    if (!commetnsOfTheQuote || commetnsOfTheQuote.length === 0) {
      return res.status(404).json({ msg: "no comments found for this quote" });
    }

    res.status(200).json({ msg: "here is your comments", commetnsOfTheQuote });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "server error", error });
  }
});

COMMENTROUTER.delete("/:id", async function (req, res) {
  try {
    let { id } = req.params;

    if (!id) return res.status(400).json({ error: "quote id is required" });

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "invalid quote ID format" });
    }

    let deletedComment = await Comment.findByIdAndUpdate(id, {comment_isActive:false});

    res.status(200).json({ msg: "comment deleted", deletedComment });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "server error", error });
  }
});

export default COMMENTROUTER;
