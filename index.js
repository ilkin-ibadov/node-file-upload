import express from "express";
import mongoose from "mongoose";
import multer from "multer";
import cors from "cors";

const app = express();
app.use(cors());

mongoose.connect("mongodb+srv://ilkin:123i973i@cluster0.9vv7xbw.mongodb.net/files")

const FileSchema = new mongoose.Schema({
    filename: String,
    contentType: String,
    data: Buffer
});

const File = mongoose.model("File", FileSchema)

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

app.post("/upload", upload.single("file"), async (req, res) => {
    try {
        const newFile = new File({
            filename: req.file.originalname,
            contentType: req.file.mimetype,
            data: req.file.buffer
        })

        await newFile.save();
        res.send("File uploaded successfully!")
    } catch (error) {
        res.status(500).send(error.message)
    }
});

app.get("/file/:id", async (req, res) => {
    try {
        const file = await File.findById(req.params.id);
        if (!file) return res.status(404).send("File not found!");

        res.contentType(file.contentType)
        res.send(file.data)
    } catch (error) {
        res.status(500).send(error.message)
    }
});

app.get("/files", async (req, res) => {
    try {
        const files = await File.find({}, "filename contentType");
        res.json(files)
    } catch (error) {
        res.status(500).send(error.message)
    }
})

app.listen(3000, () => console.log("Server running on port 3000"));