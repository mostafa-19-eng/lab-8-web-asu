const express = require('express');
const app = express();

app.use(express.json()); // parse JSON bodies

// In-memory storage
let posts = [];
let nextPostId = 1;
let nextCommentId = 1;

// GET all posts
app.get('/posts', (req, res) => {
  res.json(posts);
});

// GET single post
app.get('/posts/:id', (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));
  if (!post) return res.status(404).json({ error: 'Post not found' });
  res.json(post);
});

// POST create a post
// Body: { "content": "Hello world" }
app.post('/posts', (req, res) => {
  const { content } = req.body;
  if (!content) return res.status(400).json({ error: 'Content is required' });

  const post = { id: nextPostId++, content, comments: [] };
  posts.push(post);
  res.status(201).json(post);
});

// PUT edit a post
// Body: { "content": "Updated content" }
app.put('/posts/:id', (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));
  if (!post) return res.status(404).json({ error: 'Post not found' });

  post.content = req.body.content ?? post.content;
  res.json(post);
});

// DELETE a post
app.delete('/posts/:id', (req, res) => {
  const index = posts.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Post not found' });

  posts.splice(index, 1);
  res.json({ message: 'Post deleted' });
});

// GET comments for a post
app.get('/posts/:id/comments', (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));
  if (!post) return res.status(404).json({ error: 'Post not found' });
  res.json(post.comments);
});

// POST add a comment to a post
// Body: { "text": "Nice post!" }
app.post('/posts/:id/comments', (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));
  if (!post) return res.status(404).json({ error: 'Post not found' });

  const { text } = req.body;
  if (!text) return res.status(400).json({ error: 'Text is required' });

  const comment = { id: nextCommentId++, text };
  post.comments.push(comment);
  res.status(201).json(comment);
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));