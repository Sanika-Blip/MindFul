
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const bcrypt = require('bcrypt');
const nodemailer = require('nodemailer');
const Todo = require("./models/todo");
const Journal = require("./models/journal");


// ---- DATABASE SETUP ----
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch((err) => console.error('❌ MongoDB connection error:', err.message));

// ---- USER MODEL ----
const userSchema = new mongoose.Schema({
  googleId: String,
  email: { type: String, unique: true, required: true },
  displayName: String,
  password: String,
  quizCompleted: { type: Boolean, default: false },
  quizResponses: { type: Object, default: {} },
});

const User = mongoose.model('users', userSchema);

// ---- EXPRESS APP SETUP ----
const app = express();
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use(
  session({
    secret: process.env.SESSION_SECRET || 'supersecretkey',
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl: process.env.MONGO_URI,
      collectionName: 'sessions',
    }),
    cookie: {
      maxAge: 1000 * 60 * 60 * 24,
      httpOnly: true,
    },
  })
);


app.use(passport.initialize());
app.use(passport.session());


passport.serializeUser((user, done) => done(null, user.id));
passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (err) {
    done(err);
  }
});

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: '/auth/google/callback',
      proxy: true,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        let existingUser = await User.findOne({ googleId: profile.id });
        if (existingUser) return done(null, existingUser);

        const newUser = await new User({
          googleId: profile.id,
          displayName: profile.displayName,
          email: profile.emails[0].value,
        }).save();

        await sendWelcomeEmail(newUser.email, newUser.displayName);
        done(null, newUser);
      } catch (err) {
        done(err, null);
      }
    }
  )
);


async function sendWelcomeEmail(userEmail, userName) {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: `"Mindfull App" <${process.env.EMAIL_USER}>`,
    to: userEmail,
    subject: 'Welcome to Mindfull! ✅',
    html: `<h3>Hey ${userName},</h3><p>Your registration was successful. Welcome aboard!</p>`,
  });
}



app.post('/api/register', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ error: 'Email and password are required.' });

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ error: 'Email already in use.' });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      email,
      password: hashedPassword,
      displayName: email.split('@')[0],
    });

    await newUser.save();
    await sendWelcomeEmail(newUser.email, newUser.displayName);

    res.status(201).json({ message: 'User registered successfully!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server registration error.' });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ error: 'Email and password are required.' });

    const user = await User.findOne({ email });
    if (!user || !user.password)
      return res.status(400).json({ error: 'Invalid credentials.' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ error: 'Invalid credentials.' });

    req.login(user, (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({
        message: 'Login successful',
        quizCompleted: user.quizCompleted,
      });
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server login error.' });
  }
});


app.get('/auth/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

app.get('/auth/google/callback', passport.authenticate('google'), (req, res) => {
  if (req.user.quizCompleted) res.redirect('/home');
  else res.redirect('/quiz');
});


app.get('/api/quiz', (req, res) => {
  if (!req.user) return res.status(401).json({ error: 'Not authenticated' });

  const quizQuestions = [
    { id: 1, question: 'How often do you feel stressed?', options: ['Never', 'Sometimes', 'Often', 'Always'] },
    { id: 2, question: 'How do you usually handle conflicts?', options: ['Avoid', 'Discuss calmly', 'Get angry', 'Seek help'] },
    { id: 3, question: 'How do you spend your free time?', options: ['Exercise', 'Socialize', 'Rest', 'Work more'] },
    { id: 4, question: 'How do you spend your free time?', options: ['Exercise', 'Socialize', 'Rest', 'Work more'] },
    { id: 5, question: 'How do you spend your free time?', options: ['Exercise', 'Socialize', 'Rest', 'Work more'] },
  ];

  res.json(quizQuestions);
});

app.post('/api/quiz', async (req, res) => {
  if (!req.user) return res.status(401).json({ error: 'Not authenticated' });

  try {
    const { responses } = req.body;
    let suggestion = '';

    if (responses[1] === 'Always' || responses[1] === 'Often') {
      suggestion = 'Try mindfulness meditation or breathing exercises.';
    } else if (responses[3] === 'Work more') {
      suggestion = 'Consider balancing work with relaxation activities.';
    } else {
      suggestion = 'You have a healthy lifestyle. Keep it up!';
    }

    await User.findByIdAndUpdate(req.user._id, {
      quizCompleted: true,
      quizResponses: { responses, suggestion },
    });

    res.json({ message: 'Quiz completed successfully!', analysis: suggestion });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error saving quiz results' });
  }
});

//Journal logic

// GET journals for a specific user
app.get("/:userId", async (req, res) => {
  try {
    const journals = await Journal.find({ userId: req.params.userId }).sort({ date: -1 });
    res.json(journals);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add a new journal entry
app.post("/app/addJournal", async (req, res) => {
  try {
    const { title, content, mood, date } = req.body;

    if (!title || !content)
      return res.status(400).json({ error: "Title and content are required." });

    const newJournal = new Journal({
      title,
      content,
      mood,
      date: date || new Date(),
    });

    await newJournal.save();
    res.status(201).json({ message: "Journal added successfully!", journal: newJournal });
  } catch (err) {
    console.error("Error saving journal:", err);
    res.status(500).json({ error: "Failed to add journal." });
  }
});

// DELETE a journal (only if belongs to that user)
app.delete("/:userId/:id", async (req, res) => {
  try {
    const journal = await Journal.findOneAndDelete({
      _id: req.params.id,
      userId: req.params.userId,
    });
    if (!journal) return res.status(404).json({ message: "Not found or not authorized" });
    res.json({ message: "Journal deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// Todo logic

app.get("/app/addTodo", async (req, res) => {
  try {
    const { task } = req.query; // only task now

    if (!task) {
      return res.status(400).json({ error: "Task is required" });
    }

    // Save the To-Do without userId
    const newTodo = await Todo.create({ task });

    res.status(200).json({
      message: "Task added successfully",
      todo: newTodo,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});






app.get('/api/current_user', (req, res) => { res.json(req.user || null); }); 

app.get('/api/logout', (req, res) => { req.logout(() => { res.json({ message: 'Logged out' }); }); }); 

app.get('/', (req, res) => { res.send('✅ Backend is running!'); });


const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => console.log(`🚀 Backend server running on port ${PORT}`));

