import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { testService, uploadService } from '../services/api';

const FITNESS_TESTS = [
  { _id: '0', name: 'Height Measurement', category: 'measurement', unit: 'cm', aiEnabled: false, icon: '📏', description: 'Measure standing height without shoes', instructions: ['Stand straight against a wall', 'Remove shoes', 'Look straight ahead', 'Record measurement in cm'] },
  { _id: '1', name: 'Weight Measurement', category: 'measurement', unit: 'kg', aiEnabled: false, icon: '⚖️', description: 'Measure body weight on a scale', instructions: ['Step on scale', 'Stand still without moving', 'Record weight in kg'] },
  { _id: '2', name: 'Sit and Reach', category: 'flexibility', unit: 'cm', aiEnabled: true, icon: '🤸', description: 'Flexibility test for lower back and hamstrings', instructions: ['Sit with legs fully extended', 'Place feet flat against the box', 'Slowly reach forward as far as possible', 'Hold for 2 seconds and record distance'] },
  { _id: '3', name: 'Standing Vertical Jump', category: 'strength', unit: 'cm', aiEnabled: true, icon: '⬆️', description: 'Lower body explosive strength test', instructions: ['Stand beside a wall', 'Mark your standing reach height', 'Jump as high as possible', 'Mark highest point reached and measure difference'] },
  { _id: '4', name: 'Standing Broad Jump', category: 'strength', unit: 'cm', aiEnabled: true, icon: '↔️', description: 'Horizontal jump distance test', instructions: ['Stand behind the starting line', 'Bend knees and swing arms', 'Jump forward with both feet simultaneously', 'Measure distance from line to nearest landing point'] },
  { _id: '5', name: 'Medicine Ball Throw', category: 'strength', unit: 'meters', aiEnabled: true, icon: '🏀', description: 'Upper body strength test using 2kg medicine ball', instructions: ['Hold 2kg medicine ball at chest level', 'Stand behind the throwing line', 'Push/throw ball forward with both hands', 'Measure distance from line to landing point'] },
  { _id: '6', name: '30m Sprint', category: 'speed', unit: 'seconds', aiEnabled: true, icon: '🏃', description: 'Speed test over 30 meters from standing start', instructions: ['Stand behind the starting line', 'Start on signal', 'Sprint 30 meters at maximum speed', 'Stop timer when crossing finish line'] },
  { _id: '7', name: '4x10m Shuttle Run', category: 'agility', unit: 'seconds', aiEnabled: true, icon: '🔄', description: 'Agility and change of direction test', instructions: ['Start at one end of 10m course', 'Sprint to opposite end and touch the line', 'Return to start and repeat', 'Complete 4 lengths (40m total) as fast as possible'] },
  { _id: '8', name: 'Sit-Ups', category: 'strength', unit: 'reps', aiEnabled: true, icon: '💪', description: 'Core strength test - maximum repetitions in 60 seconds', instructions: ['Lie on back with knees bent at 90°', 'Place hands behind head', 'Curl up until elbows touch knees', 'Count total repetitions in 60 seconds'] },
  { _id: '9', name: 'Endurance Run', category: 'endurance', unit: 'minutes', aiEnabled: true, icon: '🏅', description: '800m run (under 12 years) or 1.6km run (12+ years)', instructions: ['Warm up for 5 minutes before starting', 'Run at a steady sustainable pace', 'Complete the full distance without stopping', 'Record total time in minutes and seconds'] }
];

const VideoUpload = () => {
  const { testId } = useParams();
  const navigate = useNavigate();
  const [test, setTest] = useState(null);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  useEffect(() => {
    loadTest();
  }, [testId]);

  const loadTest = async () => {
    try {
      const res = await testService.getTestById(testId);
      setTest(res.data);
    } catch {
      const fallback = FITNESS_TESTS.find(t => t._id === testId) || FITNESS_TESTS[0];
      setTest(fallback);
    }
  };

  const handleFileChange = (selectedFile) => {
    if (!selectedFile) return;
    const validTypes = ['video/mp4', 'video/avi', 'video/mov', 'video/mkv', 'video/webm', 'video/quicktime'];
    if (!validTypes.includes(selectedFile.type) && !selectedFile.name.match(/\.(mp4|avi|mov|mkv|webm)$/i)) {
      setError('Please select a valid video file (MP4, AVI, MOV, MKV, WebM)');
      return;
    }
    if (selectedFile.size > 100 * 1024 * 1024) {
      setError('File size must be less than 100MB');
      return;
    }
    setFile(selectedFile);
    setError('');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) handleFileChange(dropped);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) { setError('Please select a video file'); return; }
    setUploading(true);
    setError('');
    setUploadProgress(0);

    const formData = new FormData();
    formData.append('video', file);
    formData.append('testId', testId);

    try {
      // Simulate progress
      const interval = setInterval(() => {
        setUploadProgress(p => p < 90 ? p + 10 : p);
      }, 200);

      await uploadService.uploadVideo(formData);
      clearInterval(interval);
      setUploadProgress(100);
      setSuccess('✅ Video uploaded successfully! AI analysis is in progress...');
      setTimeout(() => navigate('/dashboard'), 2500);
    } catch (err) {
      setError(err.response?.data?.error || 'Upload failed. Please try again.');
      setUploadProgress(0);
    } finally {
      setUploading(false);
    }
  };

  const getCategoryColor = (category) => {
    const colors = { measurement: '#3b82f6', strength: '#ef4444', speed: '#f59e0b', agility: '#8b5cf6', endurance: '#10b981', flexibility: '#ec4899' };
    return colors[category] || '#6b7280';
  };

  if (!test) return <div style={styles.loading}>⏳ Loading test...</div>;

  return (
    <div style={styles.container}>
      <button onClick={() => navigate('/dashboard')} style={styles.backBtn}>← Back to Dashboard</button>

      <div style={styles.grid}>
        {/* Left: Test Info */}
        <div style={styles.infoPanel}>
          <div style={styles.testHeader}>
            <span style={styles.testIcon}>{test.icon || '🏃'}</span>
            <div>
              <span style={{ ...styles.categoryBadge, backgroundColor: getCategoryColor(test.category) }}>
                {test.category}
              </span>
              <h1 style={styles.testTitle}>{test.name}</h1>
            </div>
          </div>

          <p style={styles.testDesc}>{test.description}</p>

          <div style={styles.metaRow}>
            <div style={styles.metaItem}>
              <span style={styles.metaLabel}>Unit</span>
              <span style={styles.metaValue}>📐 {test.unit}</span>
            </div>
            <div style={styles.metaItem}>
              <span style={styles.metaLabel}>AI Analysis</span>
              <span style={styles.metaValue}>{test.aiEnabled ? '🤖 Enabled' : '❌ Manual'}</span>
            </div>
            <div style={styles.metaItem}>
              <span style={styles.metaLabel}>Category</span>
              <span style={styles.metaValue}>{test.category}</span>
            </div>
          </div>

          <div style={styles.instructionsCard}>
            <h3 style={styles.instructionsTitle}>📋 How to Perform This Test</h3>
            {(test.instructions || []).map((inst, i) => (
              <div key={i} style={styles.instructionRow}>
                <span style={styles.stepNum}>{i + 1}</span>
                <span style={styles.stepText}>{inst}</span>
              </div>
            ))}
          </div>

          {test.aiEnabled && (
            <div style={styles.aiInfoCard}>
              <h3 style={styles.aiInfoTitle}>🤖 AI Analysis Features</h3>
              <div style={styles.aiFeatures}>
                <div style={styles.aiFeature}>✅ Pose Detection</div>
                <div style={styles.aiFeature}>✅ Form Validation</div>
                <div style={styles.aiFeature}>✅ Rep Counting</div>
                <div style={styles.aiFeature}>✅ Cheat Detection</div>
                <div style={styles.aiFeature}>✅ Confidence Score</div>
                <div style={styles.aiFeature}>✅ Performance Metrics</div>
              </div>
            </div>
          )}

          <div style={styles.tipsCard}>
            <h3 style={styles.tipsTitle}>💡 Video Recording Tips</h3>
            <p style={styles.tipItem}>📱 Record in landscape mode (horizontal)</p>
            <p style={styles.tipItem}>☀️ Ensure good lighting</p>
            <p style={styles.tipItem}>👤 Keep full body visible in frame</p>
            <p style={styles.tipItem}>📏 Keep camera stable and steady</p>
            <p style={styles.tipItem}>🎬 Record the complete test without cuts</p>
          </div>
        </div>

        {/* Right: Upload Panel */}
        <div style={styles.uploadPanel}>
          <h2 style={styles.uploadTitle}>📤 Upload Test Video</h2>

          {error && <div style={styles.errorBox}>❌ {error}</div>}
          {success && <div style={styles.successBox}>{success}</div>}

          <form onSubmit={handleSubmit}>
            {/* Drop Zone */}
            <div
              style={{ ...styles.dropZone, ...(dragOver ? styles.dropZoneActive : {}), ...(file ? styles.dropZoneSuccess : {}) }}
              onDragOver={e => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              onClick={() => document.getElementById('videoInput').click()}
            >
              <input
                id="videoInput"
                type="file"
                accept="video/*"
                onChange={e => handleFileChange(e.target.files[0])}
                style={{ display: 'none' }}
              />
              {file ? (
                <div style={styles.fileInfo}>
                  <div style={styles.fileIcon}>🎬</div>
                  <div style={styles.fileName}>{file.name}</div>
                  <div style={styles.fileSize}>{(file.size / (1024 * 1024)).toFixed(2)} MB</div>
                  <div style={styles.fileReady}>✅ Ready to upload</div>
                </div>
              ) : (
                <div style={styles.dropContent}>
                  <div style={styles.dropIcon}>📹</div>
                  <div style={styles.dropText}>Drag & drop your video here</div>
                  <div style={styles.dropSubtext}>or click to browse files</div>
                  <div style={styles.dropFormats}>MP4, AVI, MOV, MKV, WebM • Max 100MB</div>
                </div>
              )}
            </div>

            {/* Progress Bar */}
            {uploading && (
              <div style={styles.progressContainer}>
                <div style={styles.progressLabel}>Uploading... {uploadProgress}%</div>
                <div style={styles.progressBar}>
                  <div style={{ ...styles.progressFill, width: `${uploadProgress}%` }} />
                </div>
              </div>
            )}

            {/* Buttons */}
            <button
              type="submit"
              disabled={uploading || !file}
              style={{ ...styles.uploadBtn, opacity: (uploading || !file) ? 0.6 : 1 }}
            >
              {uploading ? `⏳ Uploading... ${uploadProgress}%` : '🚀 Upload & Analyze with AI'}
            </button>

            {file && !uploading && (
              <button
                type="button"
                onClick={() => { setFile(null); setError(''); }}
                style={styles.clearBtn}
              >
                🗑️ Remove File
              </button>
            )}
          </form>

          {/* Requirements */}
          <div style={styles.requirementsBox}>
            <h4 style={styles.requirementsTitle}>📋 Video Requirements</h4>
            <div style={styles.requirementItem}>
              <span style={styles.reqIcon}>✅</span>
              <span>Format: MP4, AVI, MOV, MKV, WebM</span>
            </div>
            <div style={styles.requirementItem}>
              <span style={styles.reqIcon}>✅</span>
              <span>Maximum size: 100MB</span>
            </div>
            <div style={styles.requirementItem}>
              <span style={styles.reqIcon}>✅</span>
              <span>Minimum resolution: 720p</span>
            </div>
            <div style={styles.requirementItem}>
              <span style={styles.reqIcon}>✅</span>
              <span>Full body must be visible</span>
            </div>
            <div style={styles.requirementItem}>
              <span style={styles.reqIcon}>✅</span>
              <span>Good lighting required</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { maxWidth: '1200px', margin: '0 auto', padding: '2rem 1rem' },
  loading: { textAlign: 'center', padding: '4rem', fontSize: '1.5rem', color: '#6b7280' },
  backBtn: { backgroundColor: 'transparent', border: '1px solid #d1d5db', padding: '0.5rem 1rem', borderRadius: '6px', cursor: 'pointer', marginBottom: '1.5rem', color: '#374151', fontSize: '0.9rem' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' },
  infoPanel: { display: 'flex', flexDirection: 'column', gap: '1.5rem' },
  testHeader: { display: 'flex', gap: '1rem', alignItems: 'flex-start' },
  testIcon: { fontSize: '3rem', flexShrink: 0 },
  categoryBadge: { color: 'white', padding: '0.25rem 0.75rem', borderRadius: '20px', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', display: 'inline-block', marginBottom: '0.5rem' },
  testTitle: { fontSize: '1.75rem', color: '#1e3a8a', margin: 0 },
  testDesc: { fontSize: '1rem', color: '#4b5563', lineHeight: '1.6', margin: 0 },
  metaRow: { display: 'flex', gap: '1rem', flexWrap: 'wrap' },
  metaItem: { backgroundColor: '#f9fafb', padding: '0.75rem 1rem', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '0.25rem', flex: 1, minWidth: '100px' },
  metaLabel: { fontSize: '0.75rem', color: '#9ca3af', textTransform: 'uppercase', fontWeight: '600' },
  metaValue: { fontSize: '0.9rem', color: '#1f2937', fontWeight: '600' },
  instructionsCard: { backgroundColor: '#eff6ff', padding: '1.5rem', borderRadius: '10px' },
  instructionsTitle: { fontSize: '1rem', fontWeight: '700', color: '#1e40af', margin: '0 0 1rem 0' },
  instructionRow: { display: 'flex', gap: '0.75rem', alignItems: 'flex-start', marginBottom: '0.75rem' },
  stepNum: { backgroundColor: '#1e3a8a', color: 'white', width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: '700', flexShrink: 0 },
  stepText: { fontSize: '0.9rem', color: '#374151', lineHeight: '1.5' },
  aiInfoCard: { backgroundColor: '#f0fdf4', padding: '1.5rem', borderRadius: '10px' },
  aiInfoTitle: { fontSize: '1rem', fontWeight: '700', color: '#065f46', margin: '0 0 1rem 0' },
  aiFeatures: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' },
  aiFeature: { fontSize: '0.85rem', color: '#065f46', backgroundColor: '#d1fae5', padding: '0.4rem 0.75rem', borderRadius: '6px' },
  tipsCard: { backgroundColor: '#fffbeb', padding: '1.5rem', borderRadius: '10px' },
  tipsTitle: { fontSize: '1rem', fontWeight: '700', color: '#92400e', margin: '0 0 0.75rem 0' },
  tipItem: { fontSize: '0.85rem', color: '#78350f', margin: '0.4rem 0' },
  uploadPanel: { display: 'flex', flexDirection: 'column', gap: '1.5rem' },
  uploadTitle: { fontSize: '1.5rem', color: '#1e3a8a', margin: 0 },
  errorBox: { backgroundColor: '#fee2e2', color: '#dc2626', padding: '1rem', borderRadius: '8px', fontSize: '0.9rem' },
  successBox: { backgroundColor: '#d1fae5', color: '#065f46', padding: '1rem', borderRadius: '8px', fontSize: '0.9rem' },
  dropZone: { border: '2px dashed #93c5fd', borderRadius: '12px', padding: '3rem 2rem', textAlign: 'center', cursor: 'pointer', backgroundColor: '#f0f9ff', transition: 'all 0.2s' },
  dropZoneActive: { borderColor: '#3b82f6', backgroundColor: '#dbeafe' },
  dropZoneSuccess: { borderColor: '#10b981', backgroundColor: '#f0fdf4', borderStyle: 'solid' },
  dropContent: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' },
  dropIcon: { fontSize: '3rem' },
  dropText: { fontSize: '1.1rem', fontWeight: '600', color: '#1e3a8a' },
  dropSubtext: { fontSize: '0.9rem', color: '#6b7280' },
  dropFormats: { fontSize: '0.8rem', color: '#9ca3af', marginTop: '0.5rem' },
  fileInfo: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' },
  fileIcon: { fontSize: '3rem' },
  fileName: { fontSize: '1rem', fontWeight: '600', color: '#1f2937', wordBreak: 'break-all' },
  fileSize: { fontSize: '0.85rem', color: '#6b7280' },
  fileReady: { fontSize: '0.9rem', color: '#065f46', fontWeight: '600' },
  progressContainer: { marginTop: '1rem' },
  progressLabel: { fontSize: '0.9rem', color: '#374151', marginBottom: '0.5rem', fontWeight: '600' },
  progressBar: { height: '8px', backgroundColor: '#e5e7eb', borderRadius: '4px', overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#3b82f6', borderRadius: '4px', transition: 'width 0.2s' },
  uploadBtn: { width: '100%', backgroundColor: '#1e3a8a', color: 'white', border: 'none', padding: '1rem', borderRadius: '8px', fontSize: '1.1rem', fontWeight: '700', cursor: 'pointer', marginTop: '1rem' },
  clearBtn: { width: '100%', backgroundColor: '#f3f4f6', color: '#374151', border: 'none', padding: '0.75rem', borderRadius: '8px', fontSize: '0.9rem', cursor: 'pointer', marginTop: '0.5rem' },
  requirementsBox: { backgroundColor: '#f9fafb', padding: '1.5rem', borderRadius: '10px', border: '1px solid #e5e7eb' },
  requirementsTitle: { fontSize: '0.95rem', fontWeight: '700', color: '#374151', margin: '0 0 1rem 0' },
  requirementItem: { display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '0.5rem', fontSize: '0.85rem', color: '#4b5563' },
  reqIcon: { fontSize: '1rem' }
};

export default VideoUpload;
