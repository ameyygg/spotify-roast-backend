const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const UserSchema = new Schema({
    spotifyId: { type: String, required: true, unique: true },
    displayName: { type: String },
    email: { type: String },
    refreshToken: { type: String },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
})

const UserModel = mongoose.model('User', UserSchema);

module.exports = {
    UserModel
}