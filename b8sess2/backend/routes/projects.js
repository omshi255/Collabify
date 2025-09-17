const express = require("express");
const router = express.Router();
const projectCtrl = require("../controllers/projectController");
const authorize = require("../middleware/role");
const protect = require("../middleware/auth");
router.get("/", protect, projectCtrl.getProjects);

router.post(
  "/",
  protect,
  authorize(["manager", "admin", "user"]),
  projectCtrl.createProject
);
router.put("/:id",protect, projectCtrl.updateProject);
router.delete("/:id",protect, projectCtrl.deleteProject);

module.exports = router;
