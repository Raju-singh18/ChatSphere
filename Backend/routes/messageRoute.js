
import express from 'express';
import { getMessage, sendMessage } from '../controllers/messageContoller.js';
import isAuthenticated from '../middleware/iisAuthenticated.js';

const router = express.Router();

router.post("/send/:id",isAuthenticated,sendMessage);
router.get("/:id",isAuthenticated,getMessage);

export default router;
