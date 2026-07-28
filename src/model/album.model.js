const mongoose = require("mongoose")

const albumSchema = new mongoose.Schema({
    title:{
          type:String,
          required:true
    },
    artist:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"spotify_user"
    },
    songs:[{
      type:mongoose.Schema.Types.ObjectId,
        ref:"musics"
    }]
})
const albumModel = mongoose.model("albums",albumSchema)

module.exports= albumModel;
