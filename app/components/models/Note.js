import mongoose from 'mongoose';

const NoteSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  isActive: { type: Boolean, default: true },
  color: { type: String, default: '#0b84ff' },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Note || mongoose.model('Note', NoteSchema);
