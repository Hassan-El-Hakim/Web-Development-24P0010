
import React, { useState, useEffect } from 'react';

const NewPostForm = ({
  onCreatePost,
  onSavePost,
  selectedPost,
  onCancelEdit
}) => {
  const [name, setName] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (selectedPost) {
      setName(selectedPost.name);
      setContent(selectedPost.content);
    } else {
      setName('');
      setContent('');
    }
  }, [selectedPost]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !content.trim()) {
      return;
    }

    if (selectedPost) {
      onSavePost({
        ...selectedPost,
        name: name.trim(),
        content: content.trim()
      });
    } else {
      onCreatePost({
        name: name.trim(),
        content: content.trim()
      });

      setName('');
      setContent('');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ margin: '20px 0' }}>
      <h3>
        {selectedPost ? 'Edit Post' : 'Create a New Post'}
      </h3>

      <div style={{ marginBottom: '10px' }}>
        <input
          type="text"
          placeholder="Title"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ width: '100%', padding: '8px' }}
        />
      </div>

      <div style={{ marginBottom: '10px' }}>
        <textarea
          placeholder="What's on your mind?"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          style={{
            width: '100%',
            padding: '8px',
            minHeight: '80px'
          }}
        />
      </div>

      <button type="submit">
        {selectedPost ? 'Save Changes' : 'Post'}
      </button>

      {selectedPost && (
        <button
          type="button"
          onClick={onCancelEdit}
          style={{ marginLeft: '8px' }}
        >
          Cancel
        </button>
      )}
    </form>
  );
};

export default NewPostForm;
