const express = require('express');
const rewardRouter = express.Router();
const RewardController = require('../controllers/rewardController');


rewardRouter.get('/stats', RewardController.getStats);
rewardRouter.get('/search', RewardController.search);

rewardRouter.get('/:id', RewardController.getById);
rewardRouter.post('/:id/retry', RewardController.retry);
rewardRouter.post('/:id/notes', RewardController.addNote);
rewardRouter.patch('/:id/review', RewardController.toggleReview);

module.exports = rewardRouter;