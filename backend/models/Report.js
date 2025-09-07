import { mongo, Schema } from 'mongoose';
import * as mongoose from 'mongoose';

const reportSchema = new Schema({
    report_description: {
        type: String,
        required: true
    },
    report_user_id: {
        type: mongoose.Schema.ObjectId,
        ref: 'User'
    },
    report_quote_id: {
        type: mongoose.Schema.ObjectId,
        ref: 'Quote'
    },
    report_review_flag: {
        type: Boolean,
        required: true,
    }
}, {timestamps: true});

const Report = mongoose.model('Report', reportSchema);

export default Report;