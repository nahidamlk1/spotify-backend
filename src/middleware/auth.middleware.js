const userModel = require('../model/user.model');
const jwt = require("jsonwebtoken")
async function authCheck (req,res,next) {
    const token = req.cookies.token 

    if (!token) {
        res.status(400).json({ message :"you don't have token"})
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
         if (decoded.role !== "artist") {
            res.status(403).json({ message :"Only Artist can create song"})
         }
         req.user = decoded;
         next()
        
    } catch (error) {
        console.error(`authCheck ${error}`)
    }
    
}
async function authuser (req,res,next) {
    const token = req.cookies.token 

    if (!token) {
        res.status(400).json({ message :"you don't have token"})
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
         if (decoded.role !== "user") {
            res.status(403).json({ message :"Only user can get song"})
         }
         req.user = decoded;
         next()
        
    } catch (error) { 
        console.error(`authCheck ${error}`)
    }
    
}
module.exports = {authCheck,authuser} 