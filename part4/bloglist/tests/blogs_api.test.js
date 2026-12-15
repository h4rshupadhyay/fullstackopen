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
    const response = await api.
      get('/api/blogs')
      .expect(200)
      .expect('Content-Type',/application\/json/);

    assert.strictEqual(response.body.length,helper.initialBlogs.length);
});

after(async () => {
    await mongoose.connection.close();
})

