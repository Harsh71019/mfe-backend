require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const mfeRoutes = require('./routes/mfeRoutes');
const featureRoutes = require('./routes/featureRoutes');
const websocketService = require('./services/websocketService');

const app = express();
const PORT = process.env.PORT || 3015;

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again later.',
  },
});

app.use(helmet());
// app.use(limiter);
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

mongoose
  .connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/mfe-manager', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  });

app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'MFE Manager API is healthy',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/mfes', mfeRoutes);
app.use('/api/features', featureRoutes);

app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

app.use((error, req, res, next) => {
  console.error('Error:', error);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
  });
});

const server = app.listen(PORT, () => {
  console.log(`MFE Manager server running on port ${PORT}`);
  websocketService.initialize(server);
});
