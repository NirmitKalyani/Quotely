import { Router } from "express";
import User from "../models/User.js";
import Role from "../models/Role.js";
import { createTokenForUser } from "../services/authentication.js";
import { requireAuth } from "../middleware/authenctication.js";

const USERROUTER = Router();

USERROUTER.post("/login", async function (req, res) {
  try {
    let { user_email, user_password } = req.body;

    if (!user_email || !user_password) {
      return res
        .status(400)
        .json({ error: "email and password are required" });
    }

    let user = await User.findOne({ user_email }).populate("user_role_id");
    if (!user) {
      return res.status(401).json({ error: "invalid email or password" });
    }

    let isPassMatch = await User.checkPassword(
      user_password,
      user.user_password
    );
    if (!isPassMatch) {
      return res.status(401).json({ error: "invalid email or password" });
    }

    const TOKEN = createTokenForUser(user);

    return res
      .cookie("token", TOKEN)
      .status(200)
      .json({
        msg: "login success",
        user: {
          user_id: user._id,
          user_name: user.user_name,
          user_email: user.user_email,
          user_role: user.user_role_id?.role_name,
          token: TOKEN,
        },
      });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: error });
  }
});

USERROUTER.post("/register", async function (req, res) {
  try {
    let { user_name, user_email, user_password } = req.body;

    if (!user_name || !user_email || !user_password) {
      return res.status(400).json({ error: "all fields are required" });
    }

    let existingUser = await User.findOne({ user_email });
    if (existingUser) {
      return res.status(409).json({ error: "email already in use." });
    }

    let userRole = await Role.findOne({ role_name: "user" });
    if (!userRole) {
      return res.status(500).json({ error: "user role not found" });
    }

    let newUser = await User.create({
      user_name,
      user_email,
      user_password,
      user_role_id: userRole._id,
    });
    newUser.user_role_id.role_name = "user"

    const TOKEN = createTokenForUser(newUser);

    return res
      .cookie("token", TOKEN)
      .status(201)
      .json({ msg: "user created", user:{...newUser, TOKEN} });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: error });
  }
});


USERROUTER.post("/admin/login", async function (req, res) {
  try {
    let { user_email, user_password } = req.body;

    if (!user_email || !user_password) {
      return res
        .status(400)
        .json({ error: "email and password are required" });
    }

    let user = await User.findOne({ user_email }).populate("user_role_id");
    if (!user) {
      return res.status(401).json({ error: "invalid email or password" });
    }

    let isPassMatch = await User.checkPassword(
      user_password,
      user.user_password
    );
    if (!isPassMatch) {
      return res.status(401).json({ error: "invalid email or password" });
    }
    console.log(user)
    const TOKEN = createTokenForUser(user);

    return res
      .cookie("token", TOKEN)
      .status(200)
      .json({
        msg: "login success",
        user: {
          user_id: user._id,
          user_name: user.user_name,
          user_email: user.user_email,
          user_role: user.user_role_id?.role_name,
          token: TOKEN,
        },
      });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: error });
  }
});


USERROUTER.get("/admin/profile", requireAuth, async function (req, res) {
  try {
    if(!req.user) return res.status(403).json({error:"user not found"});
    let user = await User.find({
      user_email:req.user.email,
      user_isActive:true
    });
    if(!user) return res.status(403).json({error:"user not found"});
    
    return res
      .status(201)
      .json({ msg: "user found", user });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: error });
  }
});

USERROUTER.post("/admin/signup", async function (req, res) {
  try {
    let { user_name, user_email, user_password } = req.body;

    if (!user_name || !user_email || !user_password) {
      return res.status(400).json({ error: "all fields are required" });
    }

    let existingUser = await User.findOne({ user_email });
    if (existingUser) {
      return res.status(409).json({ error: "email already in use" });
    }

    let userRole = await Role.findOne({ role_name: "admin" });
    if (!userRole) {
      return res.status(500).json({ error: "admin role not found" });
    }

    let newUser = await User.create({
      user_name,
      user_email,
      user_password,
      user_role_id: userRole._id,
    });
    newUser.user_role_id.role_name = "admin"

    const TOKEN = createTokenForUser(newUser);

    return res
      .cookie("token", TOKEN)
      .status(201)
      .json({ msg: "user created", newUser });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: error });
  }
});

USERROUTER.patch("/admin/profile", requireAuth, async function (req, res) {
  try {
    let data = req.body;
    console.log(data);

    if(!data) return res.status(403).json({error:"body is required"});

    let admin = await User.findById(data._id);

    if(!admin) return res.status(403).json({error:"user not in database"});

    admin.user_name = data.name || data.user_name;
    admin.user_email = data.email || data.user_email;
    admin.user_password = data.password || data.user_password;

    admin.save();

    res.end("hey");
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: error });
  }
})

export default USERROUTER;
