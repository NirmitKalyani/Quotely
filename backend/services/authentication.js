import jwt from "jsonwebtoken";

const SECRET = "quotelysecret";

export function createTokenForUser(user) {
  const PAYLOAD = {
    _id: user._id,
    email: user.user_email,
    role: user.user_role_id.role_name,
  };

  console.log(PAYLOAD);
  return jwt.sign(PAYLOAD, SECRET, { expiresIn: "15m" });
}

export function validToken(token) {
  return jwt.verify(token, SECRET);
}
