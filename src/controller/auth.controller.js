const express = require('express')
const userModel = require('../models/user.model');
const router = express.Router()
const jwt = require("jsonwebtoken")
const bcrypt = require("bcryptjs")


async function registerController(req, res) {

    const { username, password } = req.body

    const isUserAlreadyExist = await userModel.findOne({ username })

    if (isUserAlreadyExist) {
        return res.status(409).json({
            message: "Username already in use"
        });
    }

    const user = await userModel.create({
        username,
        password: await bcrypt.hash(password, 10)
    })
    const token = jwt.sign({
        id: user._id
    }, process.env.JWT_SECRET);

    res.cookie("token", token)

    res.status(201).json({
        message: "User registered successfully!",
        user,
    })
}

async function userController(req, res) {

    const { token } = req.cookies

    if (!token) {
        return res.status(401).json({
            message: "Unauthorized"
        })
    }
    try {
        const decode = jwt.verify(token, process.env.JWT_SECRET)

        const user = await userModel.findOne({
            _id: decode.id
        }).select("-password -__v")

        res.status(200).json({
            message: "User data fetched Successfully",
            user
        })
    }

    catch (error) {
        return res.status(401).json({
            message: "Unauthorized - Invalid token"
        })
    }


}

async function loginController(req, res) {
    const { username, password } = req.body

    const user = await userModel.findOne({
        username: username
    })
    if (!user) {
        return res.status(401).json({
            message: "user account not found"
        })
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
        return res.status(401).json({
            message: "Invalid Password"
        })
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET)
    res.cookie("token", token, {
        expires: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7),
    })

    res.status(200).json({
        message: "logged in Successfully"
    })
}

async function logoutController(req, res) {
    res.clearCookie("token");
    res.status(200).json({
        message: "Logged Out Successfully"
    });
}
module.exports = {
    registerController, userController, loginController, logoutController
}