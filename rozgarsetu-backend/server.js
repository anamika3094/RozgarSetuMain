const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));

async function startServer() {

  try {

    await mongoose.connect(process.env.MONGO_URI);

    console.log("✅ MongoDB Connected");

    const workerRoutes = require("./routes/workers");
    const applicationRoutes = require("./routes/applications");
    const consumerRoutes = require("./routes/consumers");
    
    app.use("/api/consumers", consumerRoutes);
    app.use("/api/workers", workerRoutes);
    app.use("/api/applications", applicationRoutes);

    app.listen(5000, () => {
      console.log("🚀 Server running on port 5000");
    });

  } catch (err) {

    console.error("❌ MongoDB connection failed");
    console.error(err);

  }

}

startServer();