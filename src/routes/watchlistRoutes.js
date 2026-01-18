import express from 'express'
import { addToWatchlist, updateWatchlistItem, removeFromWatchlist } from '../controllers/watchlistController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';
import { validateRequest } from '../middlewares/validateRequest.js';
import { addToWatchlistSchema } from '../validators/watchlistValidator.js';

const router = express.Router();

router.use(authMiddleware);
router.post('/', validateRequest(addToWatchlistSchema), addToWatchlist);
router.delete("/:id", updateWatchlistItem);
router.delete("/:id", removeFromWatchlist);

export default router;