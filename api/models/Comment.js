const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const idValidator = require('mongoose-id-validator');

const CommentSchema = new Schema({
    news: {
        type: Schema.Types.ObjectId,
        ref: 'News',
        required: [true, 'Новость обязательна']
    },
    author: String,
    commentBody: {
        type: String,
        required: [true, 'Комментарий обязателен']
    },
});

CommentSchema.plugin(
    idValidator,
    {message: 'Передайте корректный идентификатор новости'}
);

const Comment = mongoose.model('Comment', CommentSchema);
module.exports = Comment;