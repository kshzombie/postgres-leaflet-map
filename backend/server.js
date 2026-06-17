const express = require('express');
const cors = require('cors');
const countiesRoute = require('./routes/counties');

const app = express();

// Enable CORS so your React frontend will be allowed to load this data later
app.use(cors());
app.use(express.json());

// Link our custom map query route to the URL endpoint: /api/counties
app.use('/api/counties', countiesRoute);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is successfully running on port ${PORT}`);
});