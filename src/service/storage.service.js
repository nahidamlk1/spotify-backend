const {ImageKit} = require("@imagekit/nodejs")

const imagekitUser = new ImageKit({
    privateKey :process.env.IMAGEKIT_PRIVATE_KEY,
    publicKey:process.env.IMAGEKIT_PUBLIC_KEY
})

async function uploadFile (file) {
    if (!file) {
      throw  new Error("you don't have file")
    }
    try {
        const result = await imagekitUser.files.upload({
            file,
            fileName: "music" + Date.now(),
            folder:"/music"
        })

        return result;
    } catch (error) {
        console.error(`there is a ${error} to upload file `)
    }
}

module.exports = {uploadFile};