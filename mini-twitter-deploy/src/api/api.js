const SERVER_URL = 'http://localhost:3000';

// A small helper to check the response and show useful server errors.
const checkResponse = async (response) => {
  if (!response.ok) {
    let message = `Request failed (${response.status})`;

    try {
      const errorData = await response.json();
      if (errorData.message) {
        message = errorData.message;
      }
    } catch {
      // The response may not contain JSON.
    }

    throw new Error(message);
  }

  // DELETE returns status 204, which has no response body.
  if (response.status === 204) {
    return null;
  }

  return response.json();
};

// GET all posts
export const getAllPosts = async () => {
  const response = await fetch(`${SERVER_URL}/posts`);
  return checkResponse(response);
};

// GET specific post and its comments
export const getPostDetails = async (postId) => {
  const [postResponse, commentsResponse] = await Promise.all([
    fetch(`${SERVER_URL}/posts/${postId}`),
    fetch(`${SERVER_URL}/posts/${postId}/comments`),
  ]);

  const post = await checkResponse(postResponse);
  const comments = await checkResponse(commentsResponse);

  return { post, comments };
};

// uplading a post 
export const createNewPost = async (newPostData) => {
  const response = await fetch(`${SERVER_URL}/posts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(newPostData),
  });

  return checkResponse(response);
};

// updating a specific post
export const updatePost = async (postId, updatedPostData) => {
  const response = await fetch(`${SERVER_URL}/posts/${postId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updatedPostData),
  });

  return checkResponse(response);
};

// delets a specific post
export const deletePost = async (postId) => {
  const response = await fetch(`${SERVER_URL}/posts/${postId}`, {
    method: 'DELETE',
  });

  return checkResponse(response);
};

// updating a comment
export const createNewComment = async (postId, newCommentData) => {
  const response = await fetch(`${SERVER_URL}/posts/${postId}/comments`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(newCommentData),
  });

  return checkResponse(response);
};
