const express = require("express");
const router = express.Router();
const Job = require("../models/Job");
const Application = require("../models/Application");
const auth = require("../middleware/auth");

// create job - admin
router.post("/", auth, async (req, res) => {
  try {
    console.log('User:', req.user);
    
    if (req.user.role !== "admin") {
      return res.status(403).json({ msg: "Access denied" });
    }

    const job = await Job.create({
      ...req.body,
      createdBy: req.user.id  
    });
    res.json(job);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// get all the jobs
router.get("/", async (req, res) => {
  try {
    const jobs = await Job.find().populate('createdBy', 'email');
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// update the jobs - admin
router.put("/:id", auth, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ msg: "Access denied" });
    }
    
    const job = await Job.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true, runValidators: true }
    );
    if (!job) return res.status(404).json({ msg: "Job not found" });
    res.json(job);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// delete jobs - admin
router.delete("/:id", auth, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ msg: "Access denied" });
    }
    
    const job = await Job.findByIdAndDelete(req.params.id);
    if (!job) return res.status(404).json({ msg: "Job not found" });
    res.json({ msg: "Job deleted" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// apply job
router.post("/:id/apply", auth, async (req, res) => {
  try {
    if (req.user.role !== "user") {
      return res.status(403).json({ msg: "Users only" });
    }
    
    const application = await Application.create({
      userId: req.user.id,        
      jobId: req.params.id,
    });
    res.json(application);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

router.delete("/:jobId/apply", auth, async (req, res) => {
  const userId = req.user.id; // from JWT middleware
  const jobId = req.params.jobId;

  try {
    const deleted = await Application.findOneAndDelete({ userId, jobId });
    if (!deleted) return res.status(404).json({ msg: "Application not found" });
    res.json({ msg: "Application withdrawn successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

router.get("/applications", auth, async (req, res) => {
  try {
    console.log('Fetching apps for:', req.user.id);
    
    const apps = await Application.find({ userId: req.user.id })
      .populate({
        path: 'jobId',
        model: 'Job',  
        select: 'company position type location'
      })
      .lean();  
    
    console.log('Found apps:', apps.length);
    res.json(apps);
  } catch (err) {
    console.error('Apps error:', err);
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;
