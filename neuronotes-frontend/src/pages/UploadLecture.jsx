import { useState } from "react";
import axios from "axios";

export default function UploadLecture() {
  const [file, setFile] = useState(null);
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file && !youtubeUrl) {
      alert("Please select a file or provide a YouTube URL");
      return;
    }
    setLoading(true);
    try {
      const formData = new FormData();
      if (file) formData.append("file", file);
      if (youtubeUrl) formData.append("youtubeUrl", youtubeUrl);

      const res = await axios.post("/api/lectures/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setSummary(res.data.lecture.summary || "Summary not available");
    } catch (err) {
      console.error(err);
      alert("Error uploading lecture");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-screen bg-gradient-to-br from-gray-900 via-blue-900 to-black text-white flex items-center justify-center p-8">
      <div className="w-full max-w-3xl bg-gray-800 rounded-2xl p-8 shadow-lg">
        <h1 className="text-3xl font-bold mb-6 text-center">Upload Lecture</h1>

        {/* Drag & Drop Zone */}
        <div
          className={`border-2 border-dashed rounded-xl p-8 text-center transition ${
            dragActive ? "border-blue-400 bg-blue-900/30" : "border-gray-600"
          }`}
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
        >
          <p className="mb-4 text-gray-300">
            Drag & drop your lecture video/audio here
          </p>
          <input
            type="file"
            accept="video/*,audio/*"
            onChange={handleFileChange}
            className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 p-2"
          />
          {file && (
            <p className="mt-2 text-sm text-blue-300">
              Selected: {file.name}
            </p>
          )}
        </div>

        {/* YouTube Link */}
        <div className="mt-6">
          <label className="block text-sm font-medium mb-2">
            Or enter a YouTube video URL:
          </label>
          <input
            type="url"
            placeholder="https://youtube.com/..."
            value={youtubeUrl}
            onChange={(e) => setYoutubeUrl(e.target.value)}
            className="w-full p-3 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring focus:ring-blue-400"
          />
        </div>

        {/* Upload Button */}
        <button
          onClick={handleUpload}
          disabled={loading}
          className="mt-6 w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white font-semibold rounded-lg transition"
        >
          {loading ? "Uploading & Generating..." : "Upload & Generate Summary"}
        </button>

        {/* Summary Output */}
        {summary && (
          <div className="mt-8 bg-gray-900 p-4 rounded-xl max-h-64 overflow-y-auto">
            <h2 className="text-xl font-semibold mb-2 text-blue-400">
              AI Summary
            </h2>
            <p className="text-gray-200 whitespace-pre-line">{summary}</p>
          </div>
        )}
      </div>
    </div>
  );
}
