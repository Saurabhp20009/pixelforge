const mongoose = require('mongoose');
const ImageSchema = new mongoose.Schema({
    user:{ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    prompt:{ type: String, required: true },
    setting:Object,
    replicateId:String,
    imageUrl:String,
    status:{ type: String, enum: ['pending', 'completed', 'failed'], default: 'pending' },
    error: String,
}, { timestamps: true });

module.exports = mongoose.model('Image', ImageSchema);