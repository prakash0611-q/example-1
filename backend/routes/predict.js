const express = require("express");
const router = express.Router();

router.post("/", (req, res) => {
  const { chromium, lead, arsenic } = req.body;

  const score =
    chromium * 2 +
    lead * 1.5 +
    arsenic * 1.8;

  let riskLevel = "Low";

  if (score > 8) riskLevel = "High";
  else if (score > 4) riskLevel = "Medium";

  res.json({
    riskLevel,
    score: score.toFixed(2),
    message: "CKD risk prediction completed",
  });
});

module.exports = router;
