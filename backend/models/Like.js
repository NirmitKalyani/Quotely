import { mongo, Schema } from 'mongoose';
import * as mongoose from 'mongoose';

const likeSchema = new Schema({
    like_user_id: {
        type: mongoose.Schema.ObjectId,
        ref: 'User'
    },
    like_quote_id: {
        type: mongoose.Schema.ObjectId,
        ref: 'Quote'
    },
    like_isActive: {
        type: Boolean,
        default: true
    }
});

const Like = mongoose.model('Like', likeSchema);

export default Like;