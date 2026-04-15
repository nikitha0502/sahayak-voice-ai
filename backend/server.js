require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const vapiRoutes = require("./routes/vapi");
const schemeRoutes = require("./routes/schemes");
const userRoutes = require("./routes/users");
const { initQdrant } = require("./services/qdrant");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("../frontend"));

// Routes
app.use("/vapi", vapiRoutes);
app.use("/schemes", schemeRoutes);
app.use("/users", userRoutes);

app.get("/health", (req, res) => res.json({ status: "ok" }));

// Boot
(async () => {
  await initQdrant();
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
})();
