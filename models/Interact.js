const mongoose = require('mongoose');

const interactScheme = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    songId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Music",
        required: true,
    },
    isFavorite: {type: Boolean, default: false},
    playCount: {type: Number, default: 0},
    lastPlayedAt: Date

},{timestamps: true});

module.exports = mongoose.model('Interact', interactScheme);