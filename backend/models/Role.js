import { model, Schema } from 'mongoose';

const roleSchema = new Schema({
    role_name: {
        type: String,
        required: true
    },
    role_isActive: {
        type: Boolean,
        required: true,
        default: true
    }
}, {timestamps:true});

const Role = model('Role', roleSchema);

export default Role;