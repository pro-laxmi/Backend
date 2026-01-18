import express from 'express'
import { config } from 'dotenv';
import moviesRoutes from './routes/moviesRoutes.js';
import authRoutes from './routes/authRoutes.js';
import watchlistRouter from './routes/watchlistRoutes.js';
import { connectDB, disconnectDB } from './config/db.js';

config();
await connectDB();

const app = express();
const port = process.env.PORT || 5001;

// Body parsing JSON
app.use(express.json());  // Middle ware to read JSON formats
app.use(express.urlencoded({extended: true}))   // Just an extra middleware

// API routes
app.use("/movies", moviesRoutes);
app.use("/auth", authRoutes);
app.use("/watchlist", watchlistRouter);

app.get("/hello", (req, res) => {
  res.json({
    "message": "Hello, World!"
  });
});

const server = app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

// GET, POST, PUT, DELETE Requests

// AUTH - signin, signup etc
// MOVIES - get all movies, get movie by id, add movie, update movie, delete movie
// USER - get user info, update user info, delete user
// WATCTHLIST - get watchlist, add to watchlist, remove from watchlist
// REVIEWS - get reviews for a movie, add review, update review, delete review

// Handle unhandled promise rejections (e.g Issue connecting with the Database...)
process.on('unhandledRejection', (err) => {
  console.error('Unhandled Rejection :', err);
  server.close(async () => {
    await disconnectDB();
    console.log("Closed out remaining connections.");
    process.exit(0);
  });
});

// Handle uncaught exceptions
process.on('uncaughtException', async (err) => {
  console.error('There was an uncaught error', err);
  await disconnectDB();
  process.exit(1);
});

// Handle graceful shutdown
process.on('SIGTERM', async (err) => {
  console.error('SIGTERM is recieved shutting down gracefully');
  server.close(async () => {
    await disconnectDB();
    process.exit(0);
  });
});

process.on("SIGINT", async () => {
  server.close(async () => {
    await disconnectDB();
    process.exit(0);
  });
});
