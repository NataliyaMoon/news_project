const express = require('express');
const router  = express.Router();
const {nanoid} = require('fix-esm').require('nanoid');
const multer = require('multer');
const path = require('path');
const {uploadPath} = require('./../config');
const Comment = require('../models/Comment');

const storage = multer.diskStorage({
   destination: (req, file, cb) => {
       cb(null, uploadPath);
   },
    filename: (req, file, cb) => {
       cb(null, nanoid() + path.extname(file.originalname));
    }
});

const upload = multer({storage});

const createRoutes = () => {
    router.post('/', async (req, res) => {
        const commentData = {...req.body};

        if (req.file) commentData.author = req.file.filename;
        else commentData.author = "Anonymous";

        try {
            const comment = new Comment(commentData);

            res
                .status(201)
                .send(await comment.save());
        } catch (e) {
            res
                .status(400)
                .send(e);
        }
    });

    router.get('/', async (req, res) => {
        let query = {};

        if(req.query.news) {
            query.news = req.query.news;
        }

        if(req.query.title) {
            query.title = req.query.title;
        }

        try {
            res.send(await Comment.find(query).populate('news', 'title'));
        } catch (e) {
            res.sendStatus(500);
        }
    });

    router.get('/:id', async (req, res) => {
        try {
            const result = await Comment.findById(req.params.id);

            if (result) return res.send(result);

            res.sendStatus(404);
        } catch (e) {
            res.sendStatus(500);
        }
    });

    router.delete('/:id', async (req, res) => {
        try {
            const result = await Comment.findById(req.params.id);
    
            if (!result) {
                res.status(400);
                throw new Error('Not found');
            }
            await result.remove();
            res.status(200).json({ id: req.params.id });
    
        } catch (e) {
            res.sendStatus(500);
        }
    });

    return router;
};

module.exports = createRoutes;
