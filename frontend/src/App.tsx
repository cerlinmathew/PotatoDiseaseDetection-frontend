import React, { useState } from "react";
import axios from "axios";
import bg from "./assets/image/bg.png";

interface PredictionResult {
  class: string;
  confidence: number;
}

function App() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;

    const selected = e.target.files[0];
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
    setResult(null);
  };

  const handlePredict = async () => {
    if (!file) return alert("Upload an image");

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);

      const res = await axios.post<PredictionResult>(
        "http://localhost:8000/predict",
        formData
      );

      setResult(res.data);
    } catch {
      alert("Prediction failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center relative"
      style={{ backgroundImage: `url(${bg})` }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Main Card */}
      <div className="relative backdrop-blur-lg bg-white/70 p-10 rounded-2xl shadow-xl text-center w-105">

        {/* Title */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <h1 className="text-3xl font-bold">
            Potato Disease Detection
          </h1>
        </div>

        {/* Upload + Predict */}
        <div className="flex flex-col items-center gap-5">

          <label className="bg-green-900 text-white font-semibold px-5 py-2 rounded-lg cursor-pointer hover:bg-green-800 transition">
            Upload Leaf Image
            <input type="file" hidden onChange={handleFileChange} />
          </label>

          <button
            onClick={handlePredict}
            disabled={!file || loading}
            className={`px-6 py-2 rounded-lg font-semibold transition
            ${!file
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-500 hover:bg-green-600 cursor-pointer"
              }`}
          >
            {loading ? "Predicting..." : "Predict"}
          </button>

        </div>

        {/* Preview */}
        {preview && (
          <div className="flex justify-center mt-8">
            <img
              src={preview}
              className="w-60 rounded-lg shadow-lg border border-white/40"
            />
          </div>
        )}

        {/* Result */}
        {result && (
          <div className="mt-8 p-4 rounded-lg flex flex-col gap-6 justify-between items-center">

            <div>
              <p className="text-sm font-semibold text-gray-900">Disease Predicted: </p>
              <p className="font-bold text-xl ">
                {result.class.replaceAll("_", " ")}
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;