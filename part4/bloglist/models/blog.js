//this module is responsible for the mongodb interfacing
const mongoose = require('mongoose');
const config = require('../utils/config');
const logger = require('../utils/logger');
mongoose.set('strictQuery',false);

const url = config.MONGODB_URI;

console.log('Connecting to',url);
mongoose.connect(url,{ family:4 })
  .then( () => {
    logger.info('Connected to MongoDB');
  })
  .catch( error => {
    logger.info('Error connecting to MongoDB',error.message);
  });

const blogSchema = new mongoose.Schema({
  title: String,
  author: String,
  url: String,
  likes: Number,
});

blogSchema.set('toJSON', {
  transform: (document,returnedObject) => {
    returnedObject.id = returnedObject._id;
    delete returnedObject._id;
    delete returnedObject.__v;
  }
});

module.exports = mongoose.model('Blog',blogSchema);