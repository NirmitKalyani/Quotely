import { model, Schema } from "mongoose";

const categorySchema = new Schema({
  category_name: {
    type: String,
    required: true
  },
  category_isActive: {
    type: Boolean,
    default: true
  }
}, {timestamps: true});

const Category = model('Category', categorySchema);

export default Category;