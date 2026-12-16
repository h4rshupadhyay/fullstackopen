const Blog = require('../models/blog');

const initialBlogs = [
  {
    title : "It's now or never",
    author : "Harsh Upadhyay",
    url : "https://h4rshupadhyay.github.io/2026/06/11/biohacking-lite/",
    likes: 6969
  },
  {
    title : "It's never or forever",
    author : "Harsh Sharma",
    url : "https://h4rshSharma.github.io/2026/06/11/esse-light/",
    likes: 9696
  }
]

const blogsInDb = async () => {
  const blogs = await Blog.find({});
  return blogs.map(blog => blog.toJSON());
}

module.exports = {
  initialBlogs,
  blogsInDb
}