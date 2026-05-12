const TestResult = require('../models/TestResult');

exports.getUserResults = async (req, res) => {
  try {
    const results = await TestResult.find({ userId: req.user._id })
      .populate('testId', 'name category unit')
      .sort({ createdAt: -1 });
    
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getResultById = async (req, res) => {
  try {
    const result = await TestResult.findById(req.params.id)
      .populate('testId', 'name category unit description')
      .populate('userId', 'name email profile');
    
    if (!result) {
      return res.status(404).json({ error: 'Result not found' });
    }

    if (result.userId._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Access denied' });
    }

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getLeaderboard = async (req, res) => {
  try {
    const { testId, gender, ageGroup } = req.query;
    
    let query = { status: 'completed' };
    if (testId) query.testId = testId;

    const results = await TestResult.find(query)
      .populate('userId', 'name profile')
      .populate('testId', 'name unit')
      .sort({ score: -1 })
      .limit(50);

    let filteredResults = results;
    
    if (gender) {
      filteredResults = filteredResults.filter(r => r.userId.profile.gender === gender);
    }

    if (ageGroup) {
      const [minAge, maxAge] = ageGroup.split('-').map(Number);
      filteredResults = filteredResults.filter(r => {
        const age = r.userId.profile.age;
        return age >= minAge && age <= maxAge;
      });
    }

    res.json(filteredResults.slice(0, 20));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
