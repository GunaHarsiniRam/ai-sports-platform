const Test = require('../models/Test');

exports.getAllTests = async (req, res) => {
  try {
    const tests = await Test.find();
    res.json(tests);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getTestById = async (req, res) => {
  try {
    const test = await Test.findById(req.params.id);
    if (!test) {
      return res.status(404).json({ error: 'Test not found' });
    }
    res.json(test);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createTest = async (req, res) => {
  try {
    const test = await Test.create(req.body);
    res.status(201).json(test);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.seedTests = async (req, res) => {
  try {
    await Test.deleteMany({});
    
    const tests = [
      {
        name: 'Height Measurement',
        category: 'measurement',
        description: 'Measure standing height',
        instructions: ['Stand straight against a wall', 'Remove shoes', 'Look straight ahead'],
        videoRequired: false,
        unit: 'cm',
        aiEnabled: false
      },
      {
        name: 'Weight Measurement',
        category: 'measurement',
        description: 'Measure body weight',
        instructions: ['Step on scale', 'Stand still', 'Record weight'],
        videoRequired: false,
        unit: 'kg',
        aiEnabled: false
      },
      {
        name: 'Sit and Reach',
        category: 'flexibility',
        description: 'Flexibility test',
        instructions: ['Sit with legs extended', 'Reach forward slowly', 'Hold for 2 seconds'],
        videoRequired: true,
        unit: 'cm',
        aiEnabled: true
      },
      {
        name: 'Standing Vertical Jump',
        category: 'strength',
        description: 'Lower body explosive strength',
        instructions: ['Stand beside wall', 'Jump as high as possible', 'Mark highest point'],
        videoRequired: true,
        unit: 'cm',
        aiEnabled: true
      },
      {
        name: 'Standing Broad Jump',
        category: 'strength',
        description: 'Lower body explosive strength',
        instructions: ['Stand behind line', 'Jump forward with both feet', 'Measure distance'],
        videoRequired: true,
        unit: 'cm',
        aiEnabled: true
      },
      {
        name: 'Medicine Ball Throw',
        category: 'strength',
        description: 'Upper body strength',
        instructions: ['Hold medicine ball', 'Throw forward with both hands', 'Measure distance'],
        videoRequired: true,
        unit: 'meters',
        aiEnabled: true
      },
      {
        name: '30m Sprint',
        category: 'speed',
        description: 'Speed test',
        instructions: ['Start from standing position', 'Sprint 30 meters', 'Record time'],
        videoRequired: true,
        unit: 'seconds',
        aiEnabled: true
      },
      {
        name: '4x10m Shuttle Run',
        category: 'agility',
        description: 'Agility test',
        instructions: ['Run 10m and back 4 times', 'Touch line each time', 'Record total time'],
        videoRequired: true,
        unit: 'seconds',
        aiEnabled: true
      },
      {
        name: 'Sit-Ups',
        category: 'strength',
        description: 'Core strength test',
        instructions: ['Lie on back, knees bent', 'Hands behind head', 'Complete as many as possible in 60 seconds'],
        videoRequired: true,
        unit: 'repetitions',
        aiEnabled: true
      },
      {
        name: 'Endurance Run',
        category: 'endurance',
        description: '800m for under 12, 1.6km for 12+',
        instructions: ['Run at steady pace', 'Complete full distance', 'Record time'],
        videoRequired: true,
        unit: 'minutes',
        aiEnabled: true
      }
    ];

    const createdTests = await Test.insertMany(tests);
    res.status(201).json({ message: 'Tests seeded successfully', tests: createdTests });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
