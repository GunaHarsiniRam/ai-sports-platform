const mongoose = require('mongoose');
const User = require('./models/User');
const Test = require('./models/Test');
const TestResult = require('./models/TestResult');
const dotenv = require('dotenv');
dotenv.config();

const rand = (min, max) => Math.random() * (max - min) + min;
const randInt = (min, max) => Math.floor(rand(min, max));

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/sports-platform');
    console.log('✅ Connected to MongoDB');

    await User.deleteMany({ role: 'athlete' });
    await Test.deleteMany({});
    await TestResult.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Admin
    await User.deleteMany({ email: 'admin@sai.gov.in' });
    const admin = await User.create({
      name: 'SAI Admin',
      email: 'admin@sai.gov.in',
      password: 'admin123',
      role: 'admin',
      profile: { age: 35, gender: 'other', location: 'New Delhi', state: 'Delhi', phone: '1800-000-0000' }
    });
    console.log('✅ Admin created');

    // Athletes
    const athleteData = [
      { name: 'Rahul Kumar',   email: 'rahul.kumar@example.com',   age: 18, gender: 'male',   height: 175, weight: 68, location: 'Patna',       state: 'Bihar' },
      { name: 'Priya Sharma',  email: 'priya.sharma@example.com',  age: 16, gender: 'female', height: 165, weight: 55, location: 'Jaipur',      state: 'Rajasthan' },
      { name: 'Arjun Singh',   email: 'arjun.singh@example.com',   age: 20, gender: 'male',   height: 180, weight: 75, location: 'Chandigarh',  state: 'Punjab' },
      { name: 'Sneha Patel',   email: 'sneha.patel@example.com',   age: 17, gender: 'female', height: 168, weight: 58, location: 'Ahmedabad',   state: 'Gujarat' },
      { name: 'Vikram Reddy',  email: 'vikram.reddy@example.com',  age: 19, gender: 'male',   height: 178, weight: 72, location: 'Hyderabad',   state: 'Telangana' },
      { name: 'Anjali Nair',   email: 'anjali.nair@example.com',   age: 15, gender: 'female', height: 162, weight: 52, location: 'Kochi',       state: 'Kerala' },
      { name: 'Rohan Mehta',   email: 'rohan.mehta@example.com',   age: 21, gender: 'male',   height: 182, weight: 78, location: 'Mumbai',      state: 'Maharashtra' },
      { name: 'Kavya Iyer',    email: 'kavya.iyer@example.com',    age: 14, gender: 'female', height: 158, weight: 48, location: 'Chennai',     state: 'Tamil Nadu' }
    ];

    const athletes = await User.insertMany(
      athleteData.map(a => ({
        name: a.name, email: a.email, password: 'athlete123', role: 'athlete',
        profile: { age: a.age, gender: a.gender, height: a.height, weight: a.weight, location: a.location, state: a.state, phone: '98765' + randInt(10000, 99999) }
      }))
    );
    console.log(`✅ Created ${athletes.length} athletes`);

    // Tests
    const tests = await Test.insertMany([
      { name: 'Height Measurement',    category: 'measurement', description: 'Measure standing height without shoes', instructions: ['Stand straight against a wall', 'Remove shoes', 'Look straight ahead', 'Record measurement in cm'], videoRequired: false, unit: 'cm',      aiEnabled: false },
      { name: 'Weight Measurement',    category: 'measurement', description: 'Measure body weight on a scale',        instructions: ['Step on scale', 'Stand still', 'Record weight in kg'],                                              videoRequired: false, unit: 'kg',      aiEnabled: false },
      { name: 'Sit and Reach',         category: 'flexibility', description: 'Flexibility test for lower back',       instructions: ['Sit with legs extended', 'Reach forward slowly', 'Hold 2 seconds', 'Record distance'],              videoRequired: true,  unit: 'cm',      aiEnabled: true  },
      { name: 'Standing Vertical Jump',category: 'strength',    description: 'Lower body explosive strength',         instructions: ['Stand beside wall', 'Mark standing reach', 'Jump as high as possible', 'Measure difference'],        videoRequired: true,  unit: 'cm',      aiEnabled: true  },
      { name: 'Standing Broad Jump',   category: 'strength',    description: 'Horizontal jump distance test',         instructions: ['Stand behind line', 'Jump forward with both feet', 'Measure distance from line'],                    videoRequired: true,  unit: 'cm',      aiEnabled: true  },
      { name: 'Medicine Ball Throw',   category: 'strength',    description: 'Upper body strength test',              instructions: ['Hold 2kg medicine ball', 'Stand behind line', 'Throw forward', 'Measure distance'],                  videoRequired: true,  unit: 'meters',  aiEnabled: true  },
      { name: '30m Sprint',            category: 'speed',       description: 'Speed test over 30 meters',             instructions: ['Start from standing position', 'Sprint 30m at full speed', 'Record time in seconds'],                 videoRequired: true,  unit: 'seconds', aiEnabled: true  },
      { name: '4x10m Shuttle Run',     category: 'agility',     description: 'Agility and change of direction',       instructions: ['Start at one end', 'Sprint 10m and touch line', 'Return and repeat 4 times', 'Record total time'],   videoRequired: true,  unit: 'seconds', aiEnabled: true  },
      { name: 'Sit-Ups',               category: 'strength',    description: 'Core strength - max reps in 60s',       instructions: ['Lie on back knees bent', 'Hands behind head', 'Curl up to knees', 'Count reps in 60 seconds'],       videoRequired: true,  unit: 'reps',    aiEnabled: true  },
      { name: 'Endurance Run',         category: 'endurance',   description: '800m (under 12) or 1.6km (12+)',        instructions: ['Warm up before starting', 'Run at steady pace', 'Complete full distance', 'Record total time'],       videoRequired: true,  unit: 'minutes', aiEnabled: true  }
    ]);
    console.log(`✅ Created ${tests.length} tests`);

    // Score generators per test
    const generateScore = (testName, gender) => {
      const isMale = gender === 'male';
      switch (testName) {
        case 'Height Measurement':    return isMale ? randInt(168, 185) : randInt(158, 172);
        case 'Weight Measurement':    return isMale ? randInt(60, 82)   : randInt(48, 65);
        case 'Sit and Reach':         return isMale ? randInt(15, 35)   : randInt(20, 40);
        case 'Standing Vertical Jump':return isMale ? randInt(45, 75)   : randInt(35, 60);
        case 'Standing Broad Jump':   return isMale ? randInt(190, 250) : randInt(160, 210);
        case 'Medicine Ball Throw':   return isMale ? randInt(7, 14)    : randInt(5, 10);
        case '30m Sprint':            return parseFloat((isMale ? rand(4.2, 5.5) : rand(4.8, 6.2)).toFixed(2));
        case '4x10m Shuttle Run':     return parseFloat((isMale ? rand(9.5, 12)  : rand(10.5, 13)).toFixed(2));
        case 'Sit-Ups':               return isMale ? randInt(30, 55)   : randInt(25, 45);
        case 'Endurance Run':         return parseFloat((isMale ? rand(3.5, 6)   : rand(4, 7)).toFixed(2));
        default: return randInt(50, 100);
      }
    };

    const generateMetrics = (testName, score) => {
      switch (testName) {
        case 'Height Measurement':    return { height: score };
        case 'Weight Measurement':    return { weight: score };
        case 'Sit and Reach':         return { distance: score, accuracy: parseFloat(rand(80, 95).toFixed(1)) };
        case 'Standing Vertical Jump':return { height: score, accuracy: parseFloat(rand(78, 95).toFixed(1)) };
        case 'Standing Broad Jump':   return { distance: score, accuracy: parseFloat(rand(80, 95).toFixed(1)) };
        case 'Medicine Ball Throw':   return { distance: score, accuracy: parseFloat(rand(75, 92).toFixed(1)) };
        case '30m Sprint':            return { time: score, accuracy: parseFloat(rand(82, 96).toFixed(1)) };
        case '4x10m Shuttle Run':     return { time: score, accuracy: parseFloat(rand(80, 94).toFixed(1)) };
        case 'Sit-Ups':               return { repetitions: score, accuracy: parseFloat(rand(85, 98).toFixed(1)) };
        case 'Endurance Run':         return { time: score, accuracy: parseFloat(rand(75, 92).toFixed(1)) };
        default: return { accuracy: parseFloat(rand(75, 95).toFixed(1)) };
      }
    };

    // Create results - every athlete gets all 10 tests
    const results = [];
    const statuses = ['completed', 'completed', 'completed', 'completed', 'completed', 'completed', 'completed', 'completed', 'processing', 'pending'];

    for (const athlete of athletes) {
      for (let i = 0; i < tests.length; i++) {
        const test = tests[i];
        const status = statuses[i];
        const daysAgo = randInt(1, 30);
        const createdAt = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);

        if (status === 'completed') {
          const score = generateScore(test.name, athlete.profile.gender);
          const metrics = generateMetrics(test.name, score);
          const confidence = randInt(75, 98);
          results.push({
            userId: athlete._id,
            testId: test._id,
            videoPath: test.videoRequired ? `uploads/sample-${athlete._id}-${test._id}.mp4` : null,
            score,
            metrics,
            aiAnalysis: {
              processed: test.aiEnabled,
              confidence: test.aiEnabled ? confidence : 0,
              detectedIssues: Math.random() > 0.8 ? ['Minor form deviation detected'] : [],
              frameCount: test.aiEnabled ? randInt(500, 2000) : 0,
              validPose: test.aiEnabled
            },
            status: 'completed',
            createdAt
          });
        } else {
          results.push({
            userId: athlete._id,
            testId: test._id,
            videoPath: test.videoRequired ? `uploads/sample-${athlete._id}-${test._id}.mp4` : null,
            score: null,
            metrics: {},
            aiAnalysis: { processed: false, confidence: 0, detectedIssues: [], frameCount: 0, validPose: false },
            status,
            createdAt
          });
        }
      }
    }

    await TestResult.insertMany(results);
    console.log(`✅ Created ${results.length} test results`);

    const completed = results.filter(r => r.status === 'completed').length;
    const processing = results.filter(r => r.status === 'processing').length;
    const pending = results.filter(r => r.status === 'pending').length;

    console.log('\n🎉 Database seeded successfully!\n');
    console.log('📊 Summary:');
    console.log(`   Admin:      1`);
    console.log(`   Athletes:   ${athletes.length}`);
    console.log(`   Tests:      ${tests.length}`);
    console.log(`   Results:    ${results.length} (${completed} completed, ${processing} processing, ${pending} pending)`);
    console.log('\n🔐 Login Credentials:');
    console.log('   Athlete → rahul.kumar@example.com / athlete123');
    console.log('   Admin   → admin@sai.gov.in / admin123');
    console.log('\n🌐 Open: http://localhost:3000\n');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

seedDatabase();
