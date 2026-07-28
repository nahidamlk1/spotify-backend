const mongoose = require("mongoose")

const connectdb = async function () {
    try {
        const result =  await mongoose.connect(process.env.MONGO_URL)
        console.log('connected with mongodb')
    } catch (error) {
        console.error(`To connect with db ${error}`)
    }
}

module.exports = connectdb;