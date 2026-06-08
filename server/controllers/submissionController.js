import Submission from '../models/Submission.js'

// POST /api/submissions — applicant submits form
export const createSubmission = async (req, res) => {
  try {
    const { name, email, role, githubLink, deployedLink, message } = req.body

    const existing = await Submission.findOne({ email })
    if (existing) return res.status(409).json({ message: 'You have already submitted.' })

    const submission = await Submission.create({
      userId: req.user.id,
      name,
      email,
      role,
      githubLink,
      deployedLink,
      message
    })

    res.status(201).json({ message: 'Submission received!', submission })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

// GET /api/submissions — admin views all
export const getAllSubmissions = async (req, res) => {
  try {
    const { role, status } = req.query
    const filter = {}
    if (role) filter.role = role
    if (status) filter.status = status

    const submissions = await Submission.find(filter).sort({ createdAt: -1 })
    res.status(200).json(submissions)
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

// PATCH /api/submissions/:id — admin updates status
export const updateStatus = async (req, res) => {
  try {
    const { status } = req.body
    const updated = await Submission.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    )
    if (!updated) return res.status(404).json({ message: 'Submission not found' })
    res.status(200).json(updated)
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}