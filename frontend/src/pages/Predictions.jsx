import { useState } from "react";
import API from "../services/api";

export default function Predictions() {

  const [form, setForm] = useState({
    Chromium_ppm: "",
    pH: "",
    TDS_mgL: "",
    Fluoride_mgL: "",
    Cadmium_ppm: "",
    Exposure_Years: "",
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const predict = async () => {
    const res = await API.post("/predict", form);
    setResult(res.data);
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg">

      <h2 className="text-2xl font-bold mb-6">
        CKD Risk Prediction
      </h2>

      <div className="grid grid-cols-2 gap-4">

        {Object.keys(form).map((key) => (
          <input
            key={key}
            name={key}
            placeholder={key}
            onChange={handleChange}
            className="border p-2 rounded"
          />
        ))}

      </div>

      <button
        onClick={predict}
        className="mt-4 bg-toxin-600 text-white px-6 py-2 rounded"
      >
        Predict Risk
      </button>

      {result && (
        <div className="mt-6 text-xl font-bold">
          Risk Level: {result.risk}
        </div>
      )}

    </div>
  );
}
