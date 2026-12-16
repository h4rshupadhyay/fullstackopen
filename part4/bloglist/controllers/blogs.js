const blogsRouter = require('express').Router();
const Blog = require('../models/blog');

blogsRouter.get('/', async (request,response) => {
  const blogs = await Blog.find({})
  response.json(blogs);
});

blogsRouter.get('/:id', (request,response) => {
  Blog.findById(request.params.id)
    .then(blog => {
      response.json(blog);
    });
});

blogsRouter.post('/', async (request,response,next) => {
  const body = request.body;
  const blog = new Blog({
    title : body.title,
    author: body.author,
    url: body.url,
    likes: body.likes || 0
  });
  if(!body.title || !body.url){
    response.status(400);
  }
  else {
    const result = await blog.save();
    response.status(201).json(result);
  }
})

module.exports = blogsRouter;