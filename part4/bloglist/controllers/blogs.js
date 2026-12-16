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

blogsRouter.post('/', async (request,response) => {
  const body = request.body;
  const blog = new Blog({
    title : body.title,
    author: body.author,
    url: body.url,
    likes: body.likes || 0
  });
  if(!body.title || !body.url){
    response.status(400).end();
  }
  else {
    const result = await blog.save();
    response.status(201).json(result);
  }
});

blogsRouter.put('/:id', async (request,response) => {
  const body = request.body;

  const blog = await Blog.findById(request.params.id);
  if(!blog){
    response.status(404).end();
  }
  blog.set(request.body);
  const updatedBlog = await blog.save();
  response.status(204).json(updatedBlog);

})

blogsRouter.delete('/:id', async (request,response) => {
  await Blog.findByIdAndDelete(request.params.id);
  response.status(204).end();
})

module.exports = blogsRouter;