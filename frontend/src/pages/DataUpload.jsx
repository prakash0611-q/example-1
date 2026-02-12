import { useState } from "react";
import API from "../services/api";

export default function DataUpload() {
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");

  const uploadFile = async () => {
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await API.post("/upload", formData);
      setMsg(res.data.message);
    } catch {
      setMsg("Upload failed ❌");
    }
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg">

      <h2 className="text-2xl font-bold mb-4">
        Upload Water Quality Dataset
      </h2>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        className="mb-4"
      />

      <button
        onClick={uploadFile}
        className="bg-chroma-600 text-white px-6 py-2 rounded-lg"
      >
        Upload CSV
      </button>

      <p className="mt-4">{msg}</p>

    </div>
  );
}
