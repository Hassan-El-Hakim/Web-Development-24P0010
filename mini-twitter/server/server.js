import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3000;


app.use(cors());
app.use(express.json());

// dummy storage
let posts = [];
let comments = [];
let nextPostId = 1;
let nextCommentId = 1;

// return all posts.
app.get('/posts', (req, res) => {
  res.json(posts);
});

// return one post of specific id.
app.get('/posts/:id', (req, res) => {
  const postId = Number(req.params.id);
  const post = posts.find((item) => item.id === postId);

  if (!post) {
    return res.status(404).json({ message: 'Post not found' });
  }

  res.json(post);
});

// update a specific post.
app.put('/posts/:id', (req, res) => {
  const postId = Number(req.params.id);
  const post = posts.find((item) => item.id === postId);

  if (!post) {
    return res.status(404).json({ message: 'Post not found' });
  }

  const { name, content } = req.body;

  if (typeof name !== 'string' || !name.trim() ||
      typeof content !== 'string' || !content.trim()) {
    return res.status(400).json({ message: 'Both name and content are required' });
  }

  post.name = name.trim();
  post.content = content.trim();

  res.json(post);
});

// delete a specific post and its comments.
app.delete('/posts/:id', (req, res) => {
  const postId = Number(req.params.id);
  const postIndex = posts.findIndex((item) => item.id === postId);

  if (postIndex === -1) {
    return res.status(404).json({ message: 'Post not found' });
  }

  posts.splice(postIndex, 1);
  comments = comments.filter((comment) => comment.postId !== postId);

  res.status(204).end();
});

// create a new post.
app.post('/posts', (req, res) => {
  const { name, content } = req.body;

  if (typeof name !== 'string' || !name.trim() ||
      typeof content !== 'string' || !content.trim()) {
    return res.status(400).json({ message: 'Both name and content are required' });
  }

  const post = {
    id: nextPostId++,
    name: name.trim(),
    content: content.trim(),
  };

  posts.push(post);
  res.status(201).json(post);
});

// return all comments belonging to a specific post.
app.get('/posts/:id/comments', (req, res) => {
  const postId = Number(req.params.id);
  const post = posts.find((item) => item.id === postId);

  if (!post) {
    return res.status(404).json({ message: 'Post not found' });
  }

  const postComments = comments.filter((comment) => comment.postId === postId);
  res.json(postComments);
});

// add a comment to a specific post.
app.post('/posts/:id/comments', (req, res) => {
  const postId = Number(req.params.id);
  const post = posts.find((item) => item.id === postId);

  if (!post) {
    return res.status(404).json({ message: 'Post not found' });
  }

  const { comment } = req.body;

  if (typeof comment !== 'string' || !comment.trim()) {
    return res.status(400).json({ message: 'Comment is required' });
  }

  const newComment = {
    id: nextCommentId++,
    postId,
    comment: comment.trim(),
  };

  comments.push(newComment);
  res.status(201).json(newComment);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
