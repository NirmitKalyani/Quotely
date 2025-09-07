import { Router } from "express";
import Category from "../models/Category.js";
import { requireAuth } from "../middleware/authenctication.js";

const CATEGORYROUTER = Router();

CATEGORYROUTER.get("/", requireAuth, async function (req, res) {
  try {
    let allCategories = await Category.find();
    res.status(200).json(allCategories);
  } catch (error) {
    console.log(error);
    res.status(500).json({error:"server error", error});
  }
})

CATEGORYROUTER.post("/", requireAuth, async function (req, res) {
  try {
    let { category_name } = req.body;

    if (!category_name)
      return res.status(400).json({ error: "category name required" });

    if (req.user.role !== "admin")
      return res
        .status(403)
        .json({ error: "you are not allowed to add category" });

    let category = await Category.findOne({
      category_name,
    });

    if (category) {
      if (!category.category_isActive)
        return res
          .status(409)
          .json({ error: "category is inactive kindly update category" });
      return res.status(409).json({ error: "category already exist" });
    }

    const NEWCATGORY = await Category.create({
      category_name,
    });

    res.status(200).json({ msg: "category added", NEWCATGORY});
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "server error", error });
  }
});

CATEGORYROUTER.patch("/:id", requireAuth, async function (req, res) {
  try {
    let { id } = req.params;

    if (!id) return res.status(400).json({ msg: "category is required" });

    let { category_name, category_isActive } = req.body;

    if (!category_name || !category_isActive) {
      return res.status(404).json({ error: "category information is required" });
    }

    let CATEGORY = await Category.findById(id);

    if (!CATEGORY) return res.status(404).json({ error: "category not found" });

    if (req.user.role !== "admin")
      return res
        .status(403)
        .json({ error: "you are not allowed to update category" });

    CATEGORY.category_name = category_name;
    CATEGORY.category_isActive = category_isActive;
    await CATEGORY.save();

    res.status(200).json({
      msg: "category updated",
      CATEGORY,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "server error", error });
  }
});

CATEGORYROUTER.delete("/:id", requireAuth, async function (req, res) {
  try {
    let { id } = req.params;

    if (!id) return res.status(400).json({ msg: "category is required" });

    let CATEGORY = await Category.findById(id);

    if (!CATEGORY || !CATEGORY.category_isActive) {
      return res.status(404).json({ error: "category not found or inactive" });
    }

    if (req.user.role !== "admin")
      return res
        .status(403)
        .json({ error: "you are not allowed to delete category" });

    CATEGORY.category_isActive = false;
    CATEGORY.save();

    res.status(204).json({ msg: "category deleted" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "server error", error });
  }
});

export default CATEGORYROUTER;
