const Lecture = require('../models/Lecture');
const User = require('../models/User');

// 🧠 Share a lecture with another user by username
const shareLecture = async (req, res) => {
  const { username, permission } = req.body;

  try {
    const lecture = await Lecture.findById(req.params.id);
    if (!lecture) return res.status(404).json({ message: 'Lecture not found' });

    const userToShare = await User.findOne({ username });
    if (!userToShare) return res.status(404).json({ message: 'User not found' });

    // Prevent duplicate sharing
    const alreadyShared = lecture.sharedWith.find(entry => entry.user.toString() === userToShare._id.toString());

    if (alreadyShared) {
      alreadyShared.permission = permission || 'view'; // update permission
    } else {
      lecture.sharedWith.push({
        user: userToShare._id,
        permission: permission || 'view',
      });
    }

    await lecture.save();
    res.status(200).json({ message: `Lecture shared with ${username} as ${permission}` });
  } catch (err) {
    console.error('Sharing Error:', err.message);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = {
  shareLecture,
};
