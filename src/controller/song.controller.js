const albumModel = require("../model/album.model");
const jwt = require("jsonwebtoken");
const songModel = require("../model/song.model");
const { uploadFile } = require("../service/storage.service");

async function createSong(req, res) {
    const { title } = req.body;
    const file = req.file;
    try {
        const result = await uploadFile(file.buffer.toString("base64"));

        const song = await songModel.create({
            uri: result.url,
            title,
            artist: req.user.id,
        });
        return res.status(201).json({
            message: "song created succesfully ",
            song: {
                id: song.id,
                uri: song.uri,
                title: song.title,
                artist: song.artist
            }
        })
    } catch (error) {
        console.error(error)
    }
}

async function createAlbum(req, res) {
    const { title, musicId } = req.body;
    const album = await albumModel.create({
        title,
        artist: req.user.id,
        musics: musicId
    })
    res.status(201).json({
        message: "Album created successfuly",
        album: {
            id: album.id,
            artist: album.artist,
            title: album.title,
            musics: album.musics
        }
    })

}

async function getsongs(req, res) {
    const musics = await songModel.find().populate('artist')
    res.status(200).json({
        message: "music fecthed successfuly",
        musics: musics
    })

}

async function getalbum(req, res) {
    const albumModel = require("../model/album.model");
    const album = await albumModel.find().select("title artist").populate('artist')
    res.status(200).json({
        message: "album fecthed successfuly",
        musics: album
    })

}
module.exports = {
     createSong,
     createAlbum,
     getsongs,
     getalbum }
