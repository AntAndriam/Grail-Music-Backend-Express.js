const Music = mongoose.model('Music', {
    titre: String,
    artist: String,
    album: String,
    couverture_image: String
});