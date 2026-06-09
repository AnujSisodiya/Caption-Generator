const postModel = require("../models/post.model");
const userModel = require("../models/user.model");
const generateCaption = require("../service/ai.service")
const uploadFile = require("../service/storage.service")
const crypto = require("crypto");

async function createPostController(req, res) {
    const file = req.file;
    console.log("File recieved", file);

    const base64ImageFile = Buffer.from(file.buffer).toString('base64')

    const caption = await generateCaption(base64ImageFile)

    const uuid = crypto.randomUUID();
    const result = await uploadFile(file.buffer, `${uuid}`);

    const post = await postModel.create({
        caption: caption,
        image: result.url,
        user: req.user._id
    })

    res.status(201).json({
        messsage: "Post Created Successfully",
        post
    })
}

module.exports = {
    createPostController
}