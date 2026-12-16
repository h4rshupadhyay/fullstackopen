const {test, beforeEach, after} = require('node:test');
const assert = require('node:assert');
const mongoose = require('mongoose');
const supertest = require('supertest');
const app = require('../app');
const Blog = require('../models/blog');
const helper = require('./testing_helper');

const api = supertest(app);

beforeEach(async () => {
  await Blog.deleteMany({});
  await Blog.insertMany(helper.initialBlogs);
})
test('all blogs are returned as JSON', async () => {
  const response = await api
  .get('/api/blogs')
  .expect(200)
  .expect('Content-Type',/application\/json/);

  assert.strictEqual(response.body.length,helper.initialBlogs.length);
});

test('unique identifier property of the blog is named id', async () => {
  const blogs = await helper.blogsInDb();
  const response = await api.get(`/api/blogs/${blogs[0].id}`);

  assert.strictEqual(response.body.id,blogs[0].id.toString());
})

test('making an HTTP POST request successfully creates a new blog post', async () => {
  const Blog = {
    title : "Goosfraba Bitch",
    author : "Jack Nicholson",
    url : "https://jn.com/",
    likes: 12343
  };
  const response = await api
    .post(`/api/blogs`)
    .send(Blog)
    .expect(201);

  const blogsAtEnd = await helper.blogsInDb();

  assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length +1);
  assert.strictEqual(Blog.title,response.body.title);
  assert.strictEqual(Blog.author,response.body.author);
  assert.strictEqual(Blog.url,response.body.url);
  assert.strictEqual(Blog.likes,response.body.likes);
})

test('if the likes property is missing from the request, it will default to the value 0', async () => {
  const Blog = {
    title : "Testing",
    author : "Jack Quallis",
    url : "https://jq.com/",
  };

  const response = await api
    .post('/api/blogs')
    .send(Blog)
    .expect(201);
  
  assert.strictEqual(response.body.likes,0);
});

test.only('if the title or URL are missing from the request,backend response with 400 Bad Request', async () => {
  const Blog1 = {
    author: "jack dorsey",
    url : "www.json.com",
  }
  const Blog2 = {
    title: "test1",
    author: "jack henry",
  }
  api.post('/api/blogs')
    .send(Blog1)
    .expect(400);
  
  api.post('/api/blogs')
    .send(Blog2)
    .expect(400);

  const blogsAtEnd = await helper.blogsInDb();

  assert.strictEqual((blogsAtEnd).length,helper.initialBlogs.length);
})

after(async () => {
    await mongoose.connection.close();
})

