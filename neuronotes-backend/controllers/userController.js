const User = require('../models/User');

// 🧠 Track study time and update streak
const trackStudyTime = async (req, res) => {
  const { minutes } = req.body;

  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.analytics.studyTime += minutes;

    // Streak logic
    const today = new Date().toDateString();
    const last = new Date(user.analytics.lastActive).toDateString();

    if (last !== today) {
      user.analytics.streak += 1;
    }

    user.analytics.lastActive = new Date();
    await user.save();

    res.status(200).json({ message: 'Study time tracked!', analytics: user.analytics });
  } catch (err) {
    console.error('Study time error:', err.message);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// 📊 Get analytics for logged-in user
const getAnalytics = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    res.status(200).json({ analytics: user.analytics });
  } catch (err) {
    console.error('Analytics fetch error:', err.message);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = {
  trackStudyTime,
  getAnalytics,
};
