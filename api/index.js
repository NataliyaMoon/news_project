const cors    = require('cors');
const express = require('express');
const app     = express();
const {port, db: dbConfig} = require('./config');
const mongoose = require('mongoose');
const createNewsRoutes = require('./routes/posts');
const createCommentsRoutes = require('./routes/comments');

app.use(cors());
app.use(express.json());
app.use(express.static('public'));
app.use('/api/v1/comments', createCommentsRoutes());
app.use('/api/v1/posts', createNewsRoutes());
      
const run = async () => {
    await mongoose.connect(
        dbConfig.host + '/' + dbConfig.database,
        {useNewUrlParser: true}
    );

    app.listen(port, () => {
        console.log("Server running at http://localhost:" + port);
    });

    process.on('exit', () => {
        mongoose.disconnect();
    });
};

run().catch(e => console.error(e));
