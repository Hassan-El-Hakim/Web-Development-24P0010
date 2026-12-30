import mongoose from 'mongoose';

const postSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    content: { type: String, required: true, trim: true },
  },
  {
    timestamps: true,
    // adds "id" to the JSON, so the React code can keep using post.id
    toJSON: { virtuals: true },
  }
);

export default mongoose.model('Post', postSchema);