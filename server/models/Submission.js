import mongoose from 'mongoose'

const submissionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: String,
  email: String,
  role: { type: String, enum: ['frontend', 'fullstack', 'webdev'] },
  githubLink: String,
  deployedLink: String,
  message: String,
  status: { type: String, enum: ['pending', 'reviewed', 'accepted', 'rejected'], default: 'pending' },
  createdAt: { type: Date, default: Date.now }
})

export default mongoose.model('Submission', submissionSchema)