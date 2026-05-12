const User = require('../models/User');
const TestResult = require('../models/TestResult');

exports.getAllAthletes = async (req, res) => {
  try {
    const athletes = await User.find({ role: 'athlete' })
      .select('-password')
      .sort({ createdAt: -1 });
    
    res.json(athletes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAllResults = async (req, res) => {
  try {
    const { status, testId } = req.query;
    let query = {};
    
    if (status) query.status = status;
    if (testId) query.testId = testId;

    const results = await TestResult.find(query)
      .populate('userId', 'name email profile')
      .populate('testId', 'name category')
      .sort({ createdAt: -1 });
    
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateResultStatus = async (req, res) => {
  try {
    const { status, adminNotes } = req.body;
    
    const result = await TestResult.findByIdAndUpdate(
      req.params.id,
      { status, adminNotes },
      { new: true }
    ).populate('userId', 'name email')
     .populate('testId', 'name');

    if (!result) {
      return res.status(404).json({ error: 'Result not found' });
    }

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getStatistics = async (req, res) => {
  try {
    const totalAthletes = await User.countDocuments({ role: 'athlete' });
    const totalTests = await TestResult.countDocuments();
    const pendingReviews = await TestResult.countDocuments({ status: 'pending' });
    const completedTests = await TestResult.countDocuments({ status: 'completed' });

    const recentResults = await TestResult.find()
      .populate('userId', 'name')
      .populate('testId', 'name')
      .sort({ createdAt: -1 })
      .limit(10);

    res.json({
      totalAthletes,
      totalTests,
      pendingReviews,
      completedTests,
      recentResults
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
