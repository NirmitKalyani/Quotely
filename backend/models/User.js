import { model, Schema,Types } from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new Schema(
  {
    user_name: {
      type: String,
      required: true,
    },
    user_email: {
      type: String,
      required: true,
      unique: true,
    },
    user_password: {
      type: String,
      required: true,
    },
    user_role_id: {
      type: Types.ObjectId,
      ref: "Role",
    },
    user_isActive: {
      type: Boolean,
      required: true,
      default: true,
    },
  },
  { timestamps: true }
);

userSchema.pre("save", async function (next) {

  if (!this.isModified("user_password")) return next();

  const salt = await bcrypt.genSalt(10);
  this.user_password = await bcrypt.hash(this.user_password, salt);

  next();
});

userSchema.statics.checkPassword = async function (inputPassword, hashedPassword) {
  return await bcrypt.compare(inputPassword, hashedPassword);

};


const User = model("User", userSchema);

export default User
