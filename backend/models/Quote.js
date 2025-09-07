import { model, Schema, Types } from "mongoose";

const quoteSchema = new Schema({
  quote_description: {
    type: String,
    required: true,
  },
  quote_user_id: {
    type: Types.ObjectId,
    ref: "User",
  },
  quote_category_id: {
    type: Types.ObjectId,
    ref: "Category",
  },
  quote_isActive: {
    type: Boolean,
    default: true,
  },
}, {timestamps: true});

const Quote = model("Quote", quoteSchema);

export default Quote;
