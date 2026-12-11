require('dotenv').config();
const express = require('express');
const app = express();
const Blog = require('./models/blog');
const blogsRouter = require('./controllers/blogs')
const config = require('./utils/config');
app.use(express.json());
app.use('/api/blogs',blogsRouter);

const PORT = config.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});