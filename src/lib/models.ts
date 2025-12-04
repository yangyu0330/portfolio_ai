import mongoose, { Schema, model, models } from 'mongoose';
const GuestbookSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  image: { type: String },
  message: { type: String, required: true },
  aiReply: { type: String },
  createdAt: { type: Date, default: Date.now },
});
const PostSchema = new Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  excerpt: { type: String },
  tags: { type: [String] },
  views: { type: Number, default: 0 },
  likes: { type: [String], default: [] }, 
  createdAt: { type: Date, default: Date.now },
});
const CommentSchema = new Schema({
  postId: { type: Schema.Types.ObjectId, ref: 'Post', required: true },
  authorName: { type: String, required: true },
  authorEmail: { type: String, required: true },
  authorImage: { type: String },
  content: { type: String, required: true },
  parentId: { type: Schema.Types.ObjectId, ref: 'Comment', default: null },
  createdAt: { type: Date, default: Date.now },
});
export const Guestbook = models.Guestbook || model('Guestbook', GuestbookSchema);
export const Post = models.Post || model('Post', PostSchema);
export const Comment = models.Comment || model('Comment', CommentSchema);