import 'dotenv/config';
import express from 'express';
import morgan from 'morgan';
import helmet from 'helmet';

import logger from './src/utils/logger.js';
import config from './src/config/index.js';
import menuRoutes from './src/routes/menuRoutes.js';
import corsMiddleware from './src/middlewares/cors.js';

const app = express();

// Security & Middlewares
app.use(helmet());
app.use(morgan(config.nodeEnv === 'production' ? 'common' : 'dev'));
app.use(express.json());
app.use(corsMiddleware);
app.use(express.static('public'));

// Routes
app.get('/', (req, res) => {
  res.send(`-> ${config.appName} is running correctly!`);
});

app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: config.appName,
    version: config.version,
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

app.use('/menu', menuRoutes);

// Error Handling
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Internal server error' });
});

// Start Server
app.listen(config.port, () => {
  logger.info(`-> ${config.appName} running on http://localhost:${config.port}`);
  logger.info(`-> Menu endpoint: http://localhost:${config.port}/menu`);
  logger.info(`-> Environment: ${config.nodeEnv}`);
});
