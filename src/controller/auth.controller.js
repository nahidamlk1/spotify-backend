const bcrypt = require('bcrypt');
const userModel = require('../model/user.model');
const jwt = require('jsonwebtoken');


async function userRegister(req, res) {
    const { username, email, password, role = "user" } = req.body;
    try {
        const userexit = await userModel.findOne({
            $or: [{ username: username },
            { email: email }
            ]
        })
        if (userexit) {
            res.status(409).json({ message: "Hey User already exit" })
        }

        const hash = await bcrypt.hash(password, 10)
        const newUser = await userModel.create({
            username,
            email,
            password: hash,
            role
        });

        const token = await jwt.sign({
            id: newUser.id,
            role: newUser.role
        }, process.env.JWT_SECRET);

        res.cookie("token", token)

        return res.status(201).json({
            message: "new user created succesfully",
            user: {
                id: newUser._id,
                username: newUser.username,
                email: newUser.email,
                role: newUser.role,
                token,

            }
        })

    } catch (error) {
        console.error(`There is a ${error} to create new user`)
    }

}

async function userLogin(req, res) {
    const { username, email, password } = req.body;
    try {
        const user = await userModel.findOne({
            $or: [{ username: username },
            { email: email }]
        })
        if (!user) {
            res.status(403).json({
                message: "you don't have register yet "
            })
        }

        const isPassword = await bcrypt.compare(password, user.password)
        if (!isPassword) {
            res.status(403).json({
                message: "unauhtorized password "
            })
        }

        const token = await jwt.sign({
            id: user.id,
            role: user.role
        }, process.env.JWT_SECRET)
        res.cookie("token", token)

        return res.status(200).json({
            message: "you've log in succesfuly",
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role,
                token,

            }
        })

    } catch (error) {
        console.error(`upps there is a ${error}`)
    }

}
module.exports = { userRegister, userLogin }