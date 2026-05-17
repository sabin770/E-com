require("dotenv").config();
const http = require('http');
const app = require("./src/config/express.config");
const cors = require('cors');

const httpServer = http.createServer(app);

const PORT = process.env.PORT || 9006;
const HOST = "0.0.0.0"; // must be 0.0.0.0 for Railway

app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);
    if (origin.endsWith('.vercel.app') || origin.startsWith('http://localhost')) {
      return callback(null, true);
    }
    callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

httpServer.listen(PORT, HOST, (err) => {
  if (!err) {
    console.log(`🚀 Ezyora API running on port ${PORT}`);
    console.log(`📡 API available at http://${HOST}:${PORT}/api/v1`);
    console.log("Press CTRL+C to stop the server....");
  }
});
