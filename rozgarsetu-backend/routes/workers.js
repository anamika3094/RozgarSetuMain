const express = require("express");
const router = express.Router();
const Worker = require("../models/Worker");

// GET all workers
router.get("/", async (req, res) => {
  try {
    const workers = await Worker.find();
    res.json(workers);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
});

//GET single worker
router.get("/:id", async (req, res) => {
  try {
    const worker = await Worker.findById(req.params.id);

    if (!worker) {
      return res.status(404).json({ message: "Worker not found" });
    }

    res.json(worker);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}); 

// UPDATE worker
router.put("/:id", async (req, res) => {
  try {
    const updated = await Worker.findByIdAndUpdate(
      req.params.id,
      req.body,
      { returnDocument: "after" }
    );

    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error updating worker" });
  }
});

router.post("/", async (req, res) => {
  try {
    console.log("Incoming body:", req.body);

    const worker = new Worker(req.body);
    await worker.save();

    res.status(201).json(worker);
  } catch (err) {
    console.error("CREATE ERROR:", err);
    res.status(500).json({ message: "Error creating worker", error: err.message });
  }
});

module.exports = router;
