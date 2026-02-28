const express = require("express");
const router = express.Router();
const jobcontroller = require("../controllers/jobControllers");
const upload = require("../middleware/upload");

// Create Job
router.post("/", upload.single("logo"), jobcontroller.createjob);

// Get All Jobs
router.get("/", jobcontroller.getjob);

// Get Single Job
router.get("/:id", jobcontroller.getsinglejob);

// Update Job
router.put("/:id", upload.single("logo"), jobcontroller.updatejob);

// Delete Job  ✅ FIXED
router.delete("/:id", jobcontroller.deletejob);

module.exports = router;