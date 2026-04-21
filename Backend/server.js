const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const rewardRoutes = require('./routes/rewardRoutes');
const requestLogger = require('./middleware/logger');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());
app.use(requestLogger);
app.use('/api/rewards', rewardRoutes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
