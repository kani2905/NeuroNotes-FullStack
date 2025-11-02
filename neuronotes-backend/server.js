const dotenv = require('dotenv');
dotenv.config();

console.log('Cloudinary Secret:', process.env.CLOUDINARY_API_SECRET ? 'Loaded' : 'Missing');
console.log('OpenAI Key:', process.env.OPENAI_API_KEY ? 'Loaded' : 'Missing');

const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');
connectDB();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("NeuroNotes Backend API is Running!");
});

const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

const lectureRoutes = require('./routes/lectureRoutes');
app.use('/api/lectures', lectureRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));

app.use('/api/user', require('./routes/userRoutes'));
app.use('/api/share', require('./routes/shareRoutes'));