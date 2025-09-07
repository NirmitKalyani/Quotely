import { model, Schema, Types } from 'mongoose';

const commentSchema = new Schema({
    comment_description: {
        type: String,
        required: true
    },
    comment_user_id: {
        type: Types.ObjectId,
        ref: 'User'
    },
    comment_quote_id: {
        type: Types.ObjectId,
        ref: 'Quote'
    },
    comment_isActive: {
        type: Boolean,
        default: true
    }
}, {timestamps:true});

const Comment = model('Comment', commentSchema);

export default Comment;