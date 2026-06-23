const express = require("express");
const router = express.Router();

const { addVisitor, getVisitors, updateVisitorStatus } = require("../controllers/visitorController");

router.post("/add", addVisitor);
router.get("/", getVisitors);
router.put("/:id/status", updateVisitorStatus);

module.exports = router;
