require("dotenv").config();
const app = require("./app");

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
  console.log("Routes:");
  console.log("  /api/auth -> Auth Service (3001)");
  console.log("  /api/inventory -> Inventory Service (3002)");
});
