const express = require("express");
const router = express.Router();
const Application = require("../models/Application");

/* GET ALL APPLICATIONS */
router.get("/", async (req, res) => {
  try {
    const applications = await Application.find();
    res.json(applications);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// GET SINGLE APPLICATION
router.get("/:id", async (req, res) => {

  try {

    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    res.json(application);

  } catch (err) {

    console.error(err);
    res.status(500).json({ error: err.message });

  }

});

/* CREATE APPLICATION */
router.post("/", async (req, res) => {
  try {
    const application = new Application(req.body);
    await application.save();
    res.status(201).json(application);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

router.put("/:id", async (req, res) => {

  try {

    const application = await Application.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    res.json(application);

  } catch (err) {

    res.status(500).json({ error: err.message });

  }

});

module.exports = router;