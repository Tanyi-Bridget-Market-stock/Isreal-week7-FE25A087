
// Initialize the database
require("./db");

// Load the Express application
const app = require("./app");

const PORT = process.env.PORT || 3000;

// Start the server
app.listen(PORT, () => {
  console.log(`MarketStock API running on port ${PORT}`);
});
