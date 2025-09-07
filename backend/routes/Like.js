import { Router } from "express";
import Like from "../models/Like.js";
import { requireAuth } from "../middleware/authenctication.js";
import mongoose from "mongoose";
import Quote from "../models/Quote.js";

const LIKEROUTER = Router();

LIKEROUTER.get("/:id", requireAuth, async function (req, res) {
  try {
    let { id } = req.params;

    if (!id) return res.status(400).json({ error: "quote id is required" });

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "invalid quote ID format" });
    }

    let likesOfTheQuote = await Like.find({ comment_quote_id: id, like_isActive: true });

    let userHasLiked = false;
    if (req.user && req.user._id) {
      const userLike = await Like.findOne({
        like_quote_id: id,
        like_user_id: req.user._id,
        like_isActive: true
      });
      userHasLiked = !!userLike;
    }

    res.status(200).json({ 
      msg: "here are your likes", 
      likesCount: likesOfTheQuote.length,
      userHasLiked: userHasLiked
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "server error", error });
  }
});

LIKEROUTER.post("/:id", requireAuth, async function (req, res) {
  try {
    let { id } = req.params;

    if (!id) return res.status(400).json({ error: "quote id is required" });

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "invalid quote ID format" });
    }

    let like_user_id = req.user._id;

    if (!like_user_id)
      return res.status(400).json({ error: "user not logged in" });

    let getQuote = await Quote.findById(id);
    if (!getQuote)
      return res
        .status(400)
        .json({ error: "quote not found where you want to like" });

    const existingLike = await Like.findOne({
      like_user_id,
      like_quote_id: id,
      like_isActive: true
    });

    if (existingLike) {
      
      existingLike.like_isActive = false;
      await existingLike.save();
      
      
      const likesCount = await Like.countDocuments({ 
        like_quote_id: id, 
        like_isActive: true 
      });

      res.status(200).json({ 
        msg: "quote unliked", 
        liked: false,
        likesCount: likesCount
      });
    } else {
      
      const inactiveLike = await Like.findOne({
        like_user_id,
        like_quote_id: id,
        like_isActive: false
      });

      if (inactiveLike) {
        inactiveLike.like_isActive = true;
        await inactiveLike.save();
        
        const likesCount = await Like.countDocuments({ 
          like_quote_id: id, 
          like_isActive: true 
        });

        res.status(200).json({ 
          msg: "quote liked", 
          liked: true,
          likesCount: likesCount
        });
      } else {
        const NEWLIKE = await Like.create({
          like_user_id,
          like_quote_id: id,
        });

        const likesCount = await Like.countDocuments({ 
          like_quote_id: id, 
          like_isActive: true 
        });

        res.status(200).json({ 
          msg: "quote liked", 
          liked: true,
          likesCount: likesCount,
          like: NEWLIKE
        });
      }
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "server error", error });
  }
});




export default LIKEROUTER;