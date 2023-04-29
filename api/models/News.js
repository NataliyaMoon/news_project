const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const idValidator = require('mongoose-id-validator');

const NewsSchema = new Schema({
    title: {
        type: String,
        required: [true, 'Заголовок обязателен']
    },
    info: {
        type: String,
        required: [true, 'Содержимое обязательно']
    },
    image: String,
    date: {
        type: Date,
    	default: Date.now
    }
});

const News = mongoose.model('News', NewsSchema);

module.exports = News;