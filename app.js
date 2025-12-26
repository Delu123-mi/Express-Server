const express = require('express');
const mainRoutes = require('./routes/mainRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());

app.use('/api', mainRoutes);

app.listen(PORT, () => {
  console.log(`🚀 My Express Server is running at http://localhost:${PORT}`);
  console.log(`🏠 Home route: http://localhost:3000/api/`);
  console.log(`ℹ️ About route: http://localhost:3000/api/about`);
  console.log(`⏰ Time route: http://localhost:3000/api/time`);
  console.log(`📞 Contact: http://localhost:3000/api/contact`);
  console.log(`↩️ Echo: http://localhost:3000/api/echo (POST)`);
});
