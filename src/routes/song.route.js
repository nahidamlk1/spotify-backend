const express = require("express")
const create = require("../controller/song.controller");
const middle = require("../middleware/auth.middleware")
const multer = require("multer")

//Create multer storage instance to store files in memory
const upload = multer({storage: multer.memoryStorage()})
const router = express.Router();
router.post("/createsong",middle.authCheck,upload.single("file"),create.createSong)
router.post("/createalbum",middle.authCheck,create.createAlbum)
router.post("/getalbum",middle.authuser,create.getalbum)
router.post("/",middle.authuser,create.getsongs)


module.exports=router;