import { validToken } from "../services/authentication.js";

export function authenticateCookie(cookie) {
  return (req, res, next) => {
    const TOKEN = req.cookies[cookie];
    if (!TOKEN) return next();

    try {
      const PAYLOAD = validToken(TOKEN);
      req.user = PAYLOAD;
    } catch (error) {
      console.log(error);
    }

    next();
  };
}

export function requireAuth(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ error: "unauthorized, please log in" });
  }

  next();
}
