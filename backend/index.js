import cors from "cors";
import EXPRESS from "express";
import MONGOOSE from "mongoose";
import cookieParser from "cookie-parser";
import USERROUTER from "./routes/User.js";
import LIKEROUTER from "./routes/Like.js";
import QUOTEROUTER from "./routes/quotes.js";
import CATEGORYROUTER from "./routes/Category.js";
import COMMENTROUTER from "./routes/Comments.js";
import REPORTROUTER from "./routes/Report.js";
import { authenticateCookie } from "./middleware/authenctication.js";

const APP = EXPRESS();

const PORT = 8000;

APP.use(EXPRESS.json());
APP.use(cookieParser());
APP.use(authenticateCookie("token"));

MONGOOSE.connect("mongodb://127.0.0.1:27017/quotely")
  .then(() => console.log("database connected"))
  .catch((e) => console.log("database connection error", e));

APP.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PATCH", "DELETE"],
    credentials: true,
  }));

APP.use("/user", USERROUTER);
APP.use("/quotes", QUOTEROUTER);
APP.use("/categories", CATEGORYROUTER);
APP.use("/comments", COMMENTROUTER);
APP.use("/reports", REPORTROUTER);
APP.use('/likes', LIKEROUTER);

APP.listen(PORT, function () {
  console.log(`application running on localhost port ${PORT}`);
});
