// Inserts one demo account and three posts so the feed is not empty after setup.
// Local development only.
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const User = require('../models/user');
const Post = require('../models/post');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/social-network-db';

async function seed() {
  await mongoose.connect(MONGODB_URI);

  await Post.deleteMany({});
  await User.deleteMany({ email: 'demo@nexus.local' });

  const hashedPassword = await bcrypt.hash('demo1234', 12);
  const user = await new User({
    email: 'demo@nexus.local',
    name: 'Demo User',
    password: hashedPassword,
    status: 'Seeded account'
  }).save();

  const posts = await Post.insertMany([
    {
      title: 'First post from the seed script',
      content: 'This post exists so the feed has something in it the first time you open the app.',
      imageUrl: 'https://placehold.co/600x400?text=Nexus',
      creator: user._id
    },
    {
      title: 'GraphQL instead of REST',
      content: 'The client asks for exactly the fields it renders, so the feed request does not carry fields nobody uses.',
      imageUrl: 'https://placehold.co/600x400?text=GraphQL',
      creator: user._id
    },
    {
      title: 'Real time with Socket.io',
      content: 'A new post is pushed to every connected client as soon as it is created.',
      imageUrl: 'https://placehold.co/600x400?text=Socket.io',
      creator: user._id
    }
  ]);

  user.posts = posts.map(post => post._id);
  await user.save();

  console.log(`Seeded demo@nexus.local (password: demo1234) with ${posts.length} posts.`);
  await mongoose.disconnect();
}

seed().catch(error => {
  console.error('Seeding failed:', error);
  process.exit(1);
});
