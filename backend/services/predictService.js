app.post("/api/predict", (req, res) => {

  const {
    Chromium_ppm,
    pH,
    TDS_mgL,
    Fluoride_mgL,
    Cadmium_ppm,
    Exposure_Years
  } = req.body;

  /* Dummy AI logic */
  const risk =
    Chromium_ppm > 0.1 || Cadmium_ppm > 0.003
      ? "HIGH"
      : "LOW";

  res.json({ risk });
});
