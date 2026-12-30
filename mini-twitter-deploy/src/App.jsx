
import React, { useState, useEffect } from 'react';
import PostList from './components/PostList';
import NewPostForm from './components/NewPostForm';
import SinglePostView from './components/SinglePostView';
import NewCommentForm from './components/NewCommentForm';

import {
  getAllPosts,
  getPostDetails,
  createNewPost,
  createNewComment,
  updatePost,
  deletePost,
} from './api/api';

const App = () => {
  const [view, setView] = useState('LIST_VIEW');
  const [posts, setPosts] = useState([]);
  const [selectedPostId, setSelectedPostId] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);
  const [editingPost, setEditingPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [error, setError] = useState('');

  // Load all posts.
  const loadPosts = async () => {
    const data = await getAllPosts();
    setPosts(data);
  };

  useEffect(() => {
    const loadInitialPosts = async () => {
      try {
        await loadPosts();
      } catch (err) {
        setError(err.message);
      }
    };

    loadInitialPosts();
  }, []);

  // Open one post and load its comments.
  const handleSelectPost = async (postId) => {
    try {
      setError('');
      const { post, comments } = await getPostDetails(postId);

      setSelectedPostId(postId);
      setSelectedPost(post);
      setComments(comments);
      setView('DETAIL_VIEW');
    } catch (err) {
      setError(err.message);
    }
  };

  // Return to posts list.
  const handleBackToList = () => {
    setView('LIST_VIEW');
    setSelectedPostId(null);
    setSelectedPost(null);
    setComments([]);
    setError('');
  };

  // Create a new post.
  const handleCreatePost = async (newPostData) => {
    try {
      setError('');
      await createNewPost(newPostData);
      await loadPosts();
    } catch (err) {
      setError(err.message);
    }
  };

  // Open the form with the selected post's information.
  const handleEditPost = (post) => {
    setEditingPost(post);
    setError('');
  };

  // Save the edited post.
  const handleSavePost = async (updatedPost) => {
    try {
      setError('');

      await updatePost(updatedPost.id, {
        name: updatedPost.name,
        content: updatedPost.content,
      });

      await loadPosts();

      setEditingPost(null);
    } catch (err) {
      setError(err.message);
    }
  };

  // Cancel editing.
  const handleCancelEdit = () => {
    setEditingPost(null);
    setError('');
  };

  // Delete a post.
  const handleDeletePost = async (postId) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this post?'
    );

    if (!confirmed) return;

    try {
      setError('');
      await deletePost(postId);
      await loadPosts();
    } catch (err) {
      setError(err.message);
    }
  };

  // Create a comment.
  const handleCreateComment = async (newCommentData) => {
    if (!selectedPostId) return;

    try {
      setError('');

      await createNewComment(selectedPostId, newCommentData);

      const { comments } = await getPostDetails(selectedPostId);
      setComments(comments);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1>Mini-Twitter</h1>

      {error && (
        <p role="alert" style={{ color: '#b00020' }}>
          {error}
        </p>
      )}

      {view === 'LIST_VIEW' ? (
        <>
          <NewPostForm
            onCreatePost={handleCreatePost}
            onSavePost={handleSavePost}
            selectedPost={editingPost}
            onCancelEdit={handleCancelEdit}
          />

          <PostList
            posts={posts}
            onSelectPost={handleSelectPost}
            onUpdatePost={handleEditPost}
            onDeletePost={handleDeletePost}
          />
        </>
      ) : (
        <>
          <button
            onClick={handleBackToList}
            style={{ marginBottom: '20px' }}
          >
            &larr; Back to Posts
          </button>

          <SinglePostView
            post={selectedPost}
            comments={comments}
          />

          <NewCommentForm
            onCreateComment={handleCreateComment}
          />
        </>
      )}
    </div>
  );
};

export default App;
