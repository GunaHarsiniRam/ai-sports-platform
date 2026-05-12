# Fitness Test Dataset - Annexure

## Overview
This document outlines the 10 standardized fitness tests supported by the AI-Powered Sports Talent Assessment Platform.

## Test Categories

### 1. Measurement Tests
- **Height**: Standing height measurement in cm
- **Weight**: Body weight measurement in kg

### 2. Flexibility Tests
- **Sit and Reach**: Measures lower back and hamstring flexibility
  - Unit: cm
  - AI Analysis: Pose detection for proper form

### 3. Strength Tests

#### Lower Body Explosive Strength
- **Standing Vertical Jump**: Maximum vertical jump height
  - Unit: cm
  - AI Analysis: Jump height detection, takeoff and landing analysis

- **Standing Broad Jump**: Maximum horizontal jump distance
  - Unit: cm
  - AI Analysis: Distance estimation, form validation

#### Upper Body Strength
- **Medicine Ball Throw**: Overhead medicine ball throw distance
  - Unit: meters
  - AI Analysis: Throwing motion analysis

#### Core Strength
- **Sit-Ups**: Maximum repetitions in 60 seconds
  - Unit: repetitions
  - AI Analysis: Automated rep counting, form validation

### 4. Speed Tests
- **30m Standing Start Sprint**: Sprint time for 30 meters
  - Unit: seconds
  - AI Analysis: Motion tracking, speed calculation

### 5. Agility Tests
- **4 × 10 Meter Shuttle Run**: Agility and change of direction
  - Unit: seconds
  - AI Analysis: Movement pattern analysis

### 6. Endurance Tests
- **Endurance Run**: Distance-based running test
  - Under 12 years: 800m run
  - 12+ years: 1.6km run
  - Unit: minutes
  - AI Analysis: Pace tracking, endurance metrics

## AI Analysis Capabilities

### Pose Detection
- Uses MediaPipe for 33-point body landmark detection
- Real-time pose validation
- Form correction suggestions

### Repetition Counting
- Automated counting for sit-ups and similar exercises
- Angle-based movement detection
- Invalid rep filtering

### Jump Analysis
- Vertical displacement calculation
- Takeoff and landing detection
- Height/distance estimation

### Motion Tracking
- Speed and velocity calculation
- Movement pattern analysis
- Trajectory tracking

### Cheat Detection
- Invalid posture detection
- Video manipulation detection
- Frame consistency analysis
- Pose confidence scoring

## Performance Benchmarks

### Age Groups
- Under 12 years
- 12-14 years
- 15-17 years
- 18+ years

### Gender Categories
- Male
- Female
- Other

### Scoring System
Each test result includes:
- Raw score (time, distance, reps, etc.)
- AI confidence score (0-100%)
- Form validation status
- Detected issues/warnings
- Percentile ranking (compared to age/gender group)

## Video Requirements

### Technical Specifications
- Format: MP4, AVI, MOV, MKV, WebM
- Maximum size: 100MB
- Minimum resolution: 720p
- Frame rate: 24-60 fps
- Duration: 10 seconds to 5 minutes

### Recording Guidelines
- Clear, well-lit environment
- Full body visible in frame
- Stable camera position
- Minimal background movement
- Clear view of test execution

## Data Storage

All test results are stored with:
- User ID
- Test ID
- Video file path
- Raw score
- AI analysis metrics
- Timestamp
- Status (pending/processing/completed/rejected)
- Admin notes (if any)
