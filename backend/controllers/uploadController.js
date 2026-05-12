const TestResult = require('../models/TestResult');
const { spawn }  = require('child_process');
const path       = require('path');

// Map test name → python script
const getScript = (testName) => {
  const name = testName.toLowerCase();
  if (name.includes('sit-up') || name.includes('situp') || name.includes('sit up'))
    return 'situp_counter.py';
  if (name.includes('vertical jump') || name.includes('broad jump'))
    return 'jump_detector.py';
  if (name.includes('sprint') || name.includes('30m'))
    return 'run_tracker.py';
  if (name.includes('endurance') || name.includes('800') || name.includes('1.6'))
    return 'run_tracker.py';
  if (name.includes('shuttle'))
    return 'shuttle_run_analyzer.py';
  if (name.includes('sit and reach') || name.includes('flexibility'))
    return 'flexibility_analyzer.py';
  if (name.includes('height'))
    return 'height_analyzer.py';
  if (name.includes('medicine') || name.includes('throw'))
    return 'jump_detector.py';   // uses displacement logic
  return 'general_analyzer.py';
};

exports.uploadVideo = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No video file uploaded' });
    }

    const { testId, manualScore } = req.body;
    const videoPath = req.file.path;

    const testResult = await TestResult.create({
      userId:    req.user._id,
      testId,
      videoPath,
      status:    'processing'
    });

    // If athlete provided a manual score (weight/height typed in), save immediately
    if (manualScore && !isNaN(parseFloat(manualScore))) {
      await TestResult.findByIdAndUpdate(testResult._id, {
        score:  parseFloat(manualScore),
        status: 'completed',
        aiAnalysis: { processed: false, confidence: 100, detectedIssues: [], frameCount: 0, validPose: true }
      });
      return res.status(201).json({
        message:  'Score recorded successfully',
        resultId: testResult._id,
        status:   'completed',
        score:    parseFloat(manualScore)
      });
    }

    // Async AI processing
    processVideoWithAI(testResult._id, videoPath, testId);

    res.status(201).json({
      message:  'Video uploaded! AI analysis started...',
      resultId: testResult._id,
      status:   'processing'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

async function processVideoWithAI(resultId, videoPath, testId) {
  try {
    const Test = require('../models/Test');
    const test = await Test.findById(testId);

    if (!test) {
      await TestResult.findByIdAndUpdate(resultId, { status: 'completed', 'aiAnalysis.processed': false });
      return;
    }

    // Weight measurement has no AI — mark complete
    if (test.name.toLowerCase().includes('weight')) {
      await TestResult.findByIdAndUpdate(resultId, {
        status: 'completed',
        'aiAnalysis.processed': false,
        'aiAnalysis.detectedIssues': ['Weight measurement requires manual entry']
      });
      return;
    }

    const scriptName      = getScript(test.name);
    const pythonPath      = process.env.PYTHON_PATH || 'python';
    const scriptPath      = path.join(__dirname, '../ai-module', scriptName);
    const absoluteVideo   = path.resolve(videoPath);

    console.log(`🤖 Running AI: ${scriptName} on ${absoluteVideo}`);

    const pythonProcess = spawn(pythonPath, [scriptPath, absoluteVideo]);

    let outputData = '';
    let errorData  = '';

    pythonProcess.stdout.on('data', d => { outputData += d.toString(); });
    pythonProcess.stderr.on('data', d => { errorData  += d.toString(); });

    pythonProcess.on('close', async (code) => {
      console.log(`AI exit code: ${code}`);
      if (errorData) console.log(`AI stderr: ${errorData.slice(0, 300)}`);

      if (code === 0 && outputData.trim()) {
        try {
          // Extract last JSON line (mediapipe may print warnings before)
          const lines = outputData.trim().split('\n');
          const jsonLine = lines.reverse().find(l => l.trim().startsWith('{'));
          const result = JSON.parse(jsonLine);

          await TestResult.findByIdAndUpdate(resultId, {
            score:   result.score,
            metrics: result.metrics,
            aiAnalysis: {
              processed:      true,
              confidence:     result.confidence  || 0,
              detectedIssues: result.issues      || [],
              frameCount:     result.frameCount  || 0,
              validPose:      result.validPose   || false
            },
            status: 'completed'
          });
          console.log(`✅ AI complete: score=${result.score}`);
        } catch (parseErr) {
          console.error('JSON parse error:', parseErr.message, outputData.slice(0, 200));
          await TestResult.findByIdAndUpdate(resultId, {
            status: 'completed',
            'aiAnalysis.processed': false,
            'aiAnalysis.detectedIssues': ['AI output parse error']
          });
        }
      } else {
        await TestResult.findByIdAndUpdate(resultId, {
          status: 'completed',
          'aiAnalysis.processed': false,
          'aiAnalysis.detectedIssues': ['AI processing failed - check video quality']
        });
      }
    });

    // Timeout after 5 minutes
    setTimeout(() => {
      pythonProcess.kill();
      TestResult.findByIdAndUpdate(resultId, {
        status: 'completed',
        'aiAnalysis.processed': false,
        'aiAnalysis.detectedIssues': ['AI processing timed out']
      });
    }, 5 * 60 * 1000);

  } catch (error) {
    console.error('processVideoWithAI error:', error);
    await TestResult.findByIdAndUpdate(resultId, {
      status: 'completed',
      'aiAnalysis.processed': false
    });
  }
}

exports.getUploadStatus = async (req, res) => {
  try {
    const result = await TestResult.findById(req.params.id)
      .populate('testId', 'name category unit')
      .populate('userId', 'name email');
    if (!result) return res.status(404).json({ error: 'Result not found' });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
