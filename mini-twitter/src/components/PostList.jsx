import React from 'react';

const PostList = ({ posts, onSelectPost, onUpdatePost, onDeletePost }) => {
  return (
    <div>
      <h2>Posts</h2>
      {posts.length > 0 ? (
        posts.map((post) => (
          <div
            key={post.id}
            style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}
          >
            <div
              onClick={() => onSelectPost(post.id)}
              style={{ cursor: 'pointer' }}
            >
              <h3>{post.name}</h3>
              <p>{post.content}</p>
              <small>Click the post to view its comments.</small>
            </div>
            <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
              <button
                type="button"
                onClick={() => onUpdatePost(post)}
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => onDeletePost(post.id)}
                style={{ backgroundColor: '#dc3545' }}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      ) : (
        <p>No posts yet. Create the first post!</p>
      )}
    </div>
  );
};

export default PostList;
