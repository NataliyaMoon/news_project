const router = require('express').Router();
const News = require('../models/News');
const { nanoid } = require('fix-esm').require('nanoid');
const multer = require('multer');
const path = require('path');
const { uploadPath } = require('./../config');

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
        cb(null, nanoid() + path.extname(file.originalname));
    }
});

const upload = multer({ storage });

const createRoutes = () => {
    router.get('/', async (req, res) => {
        try {
            res.send(await News.find().select('image title date'));
        } catch (e) {
            res.sendStatus(502);
        }
    });

    router.get('/:id', async (req, res) => {
        try {
            const news = await News.findById(req.params.id);

            if (!news) return res.sendStatus(404);

            res.send(news);
        } catch (e) {
            res.sendStatus(500);
        }
    });

    router.post('/', upload.single('image'), async (req, res) => {
        const newsData = { ...req.body };

        if (req.file) newsData.image = req.file.filename;
        else newsData.image = null;

        try {
            const news = new News(newsData);

            res
                .status(201)
                .send(await news.save());
        } catch (e) {
            res
                .status(400)
                .send(e);
        }
    });

    router.delete('/:id', async (req, res) => {
        try {
            const result = await News.findById(req.params.id);
            
            if (!result) {
                res.status(400);
                throw new Error('Not found');
            }

            await Comment.find({result}).deleteMany();
            await result.deleteOne();

            // await result.remove();
            // res.status(200).json({ id: req.params.id });
    
        } catch (e) {
            res.sendStatus(500);
        }
    });

    return router;
};

module.exports = createRoutes;
