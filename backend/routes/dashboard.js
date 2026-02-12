const express = require("express");
const router = express.Router();
const fs = require("fs");
const csv = require("csv-parser");

router.get("/data", (req, res) => {
  const results = [];

  fs.createReadStream("./data/merged_dataset.csv")
    .pipe(csv())
    .on("data", (row) => {
      results.push({
        location: row.location,
        chromium: Number(row.chromium),
        lead: Number(row.lead),
        arsenic: Number(row.arsenic),
        kidney_cases: Number(row.kidney_cases),
        cancer_cases: Number(row.cancer_cases),
        risk_score: Number(row.risk_score),
        risk_level: row.risk_level,
      });
    })
    .on("end", () => {
      res.json(results);
    });
});

module.exports = router;
