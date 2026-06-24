const express = require("express");
const router = express.Router();

const { addVisitor, getVisitors, updateVisitorStatus, deleteVisitor } = require("../controllers/visitorController");

router.post("/add", addVisitor);
router.get("/", getVisitors);
router.put("/:id/status", updateVisitorStatus);
router.delete("/:id", deleteVisitor);

module.exports = router;
