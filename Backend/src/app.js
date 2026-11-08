const express = require('express');
const multer = require('multer');
const uploadFile = require("./services/storage.services");
const postModel = require("./models/post.model")
const cors = require("cors")
 
const app = express();
app.use(express.json());
app.use(cors())

const storage = multer.memoryStorage();
const upload = multer({storage: storage });

app.post('/create-post', upload.single("image"),async (req, res) => {
    try{
        if (!req.file) {
            return res.status(400).json({ message: "Image is required" });
        }

        const result = await uploadFile(req.file.buffer);
        
        const post = await postModel.create({
            image: result.url,
            caption: req.body.caption
        });

        res.status(201).json({
            message: "Post created successfully",
            post
        });
    } catch(error) {
        res.status(500).json({
            message: "Server error"
        })
    }
})

app.get('/create-post', async (req, res) => {
    try{
        const posts = await postModel.find();

        res.status(200).json({
            message: "Posts fetched successfully",
            posts
        });
    } catch(error) {
        res.status(500).json({
            message: "Server error"
        })
    }
})


module.exports = app;