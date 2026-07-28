const mongoose = require("mongoose");

const music_schema = new mongoose.Schema({
  uri: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  artist: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: true,
  },
});

const songModel = mongoose.model("musics", music_schema);

module.exports = songModel;
