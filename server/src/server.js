require('dotenv').config();

const http = require('http');
const { Server } = require('socket.io');

const app = require('./app');
const pool = require('./config/database');

const PORT = process.env.PORT || 3001;

const httpServer = http.createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});

io.on('connection', (socket) => {
  const activeSessions = io.engine.clientsCount;

  console.log(`Socket connected: ${socket.id}`);
  console.log(`Active sessions: ${activeSessions}`);

  io.emit('active-sessions', activeSessions);

  socket.on('disconnect', () => {
    setTimeout(() => {
      const updatedActiveSessions = io.engine.clientsCount;

      console.log(`Socket disconnected: ${socket.id}`);
      console.log(`Active sessions: ${updatedActiveSessions}`);

      io.emit('active-sessions', updatedActiveSessions);
    }, 0);
  });
});

const startServer = async () => {
  try {
    const connection = await pool.getConnection();

    console.log('Connected to MySQL successfully');

    connection.release();

    httpServer.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to connect to MySQL:', error.message);
    process.exit(1);
  }
};

startServer();
