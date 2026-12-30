import express from 'express';
import mongoose from 'mongoose';
import Post from '../models/Post.js';
import Comment from '../models/Comment.js';

const router = express.Router();

const isText = (value) => typeof value === 'string' && value.trim() !== '';

// runs for every route that has :id
router.param('id', (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) {
    return res.status(404).json({ message: 'Post not found' });
  }
  next();
});

// GET /posts - return all posts.
router.get('/', async (req, res, next) => {
  try {
    const posts = await Post.find().sort({ createdAt: 1 });
    res.json(posts);
  } catch (error) {
    next(error);
  }
});

// GET /posts/:id - return one post.
router.get('/:id', async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    res.json(post);
  } catch (error) {
    next(error);
  }
});

// POST /posts - create a new post.
router.post('/', async (req, res, next) => {
  try {
    const { name, content } = req.body;

    if (!isText(name) || !isText(content)) {
      return res.status(400).json({ message: 'Both name and content are required' });
    }

    const post = await Post.create({ name, content });
    res.status(201).json(post);
  } catch (error) {
    next(error);
  }
});

// PUT /posts/:id - update a post.
router.put('/:id', async (req, res, next) => {
  try {
    const { name, content } = req.body;

    if (!isText(name) || !isText(content)) {
      return res.status(400).json({ message: 'Both name and content are required' });
    }

    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { name, content },
      { new: true, runValidators: true }
    );

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    res.json(post);
  } catch (error) {
    next(error);
  }
});

// DELETE /posts/:id - delete a post and its comments.
router.delete('/:id', async (req, res, next) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    await Comment.deleteMany({ postId: req.params.id });
    res.status(204).end();
  } catch (error) {
    next(error);
  }
});

// GET /posts/:id/comments - return the comments of a post.
router.get('/:id/comments', async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const comments = await Comment.find({ postId: req.params.id }).sort({ createdAt: 1 });
    res.json(comments);
  } catch (error) {
    next(error);
  }
});

// POST /posts/:id/comments - add a comment to a post.
router.post('/:id/comments', async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const { comment } = req.body;

    if (!isText(comment)) {
      return res.status(400).json({ message: 'Comment is required' });
    }

    const newComment = await Comment.create({ postId: post._id, comment });
    res.status(201).json(newComment);
  } catch (error) {
    next(error);
  }
});

export default router;